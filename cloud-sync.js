(() => {
  const config = window.SUPABASE_CONFIG || {};
  const $ = id => document.getElementById(id);
  const status = $('sync-status');
  const note = $('sync-setup-note');
  const form = $('sync-form');
  const account = $('sync-account');
  let client = null;
  let user = null;
  let channel = null;
  let saveTimer = null;
  let syncQueue = Promise.resolve();
  let cloudRevision = '';

  function showStatus(message, kind = '') {
    if (!status) return;
    status.textContent = message;
    status.className = `sync-status ${kind}`;
  }

  function showAccount(nextUser) {
    user = nextUser || null;
    form.classList.toggle('hidden', Boolean(user));
    account.classList.toggle('hidden', !user);
    if (user) $('sync-account-email').textContent = `已登录：${user.email || '同步账号'}`;
  }

  function timestamp(value) {
    const n = Date.parse(value || '');
    return Number.isFinite(n) ? n : 0;
  }

  function mergeByKey(localRows = [], cloudRows = [], keyFn, timeFn = x => x?.updated) {
    const rows = new Map();
    for (const item of localRows) if (item) rows.set(keyFn(item), item);
    for (const item of cloudRows) {
      if (!item) continue;
      const key = keyFn(item), old = rows.get(key);
      if (!old || timestamp(timeFn(item)) >= timestamp(timeFn(old))) rows.set(key, item);
    }
    return [...rows.values()];
  }

  function mergeStates(local = {}, cloud = {}) {
    const localState = window.StudyApp.readState();
    const merged = {
      ...cloud,
      ...local,
      terms: mergeByKey(local.terms, cloud.terms, t => t.id || `${t.exam}|${t.chapter}|${t.en.toLowerCase()}`),
      maps: mergeByKey(local.maps, cloud.maps, m => m.id, m => m.updated),
      questions: mergeByKey(local.questions, cloud.questions, q => q.id),
      checkins: [...new Set([...(cloud.checkins || []), ...(local.checkins || [])])].sort(),
      history: mergeByKey(local.history, cloud.history, h => `${h.exam}|${h.date}|${h.score}|${h.total}`, h => h.date).map(row => { const key = h => `${h.exam}|${h.date}|${h.score}|${h.total}`; const detailed = [...(local.history || []), ...(cloud.history || [])].find(item => key(item) === key(row) && Array.isArray(item.questions) && item.questions.length); return detailed && !(Array.isArray(row.questions) && row.questions.length) ? { ...row, questions: detailed.questions } : row; }),
      mastery: { ...(cloud.mastery || {}) }
    };
    for (const [id, localValue] of Object.entries(local.mastery || {})) {
      const cloudValue = merged.mastery[id] || {};
      merged.mastery[id] = {
        ...cloudValue,
        ...localValue,
        correct: Math.max(Number(localValue.correct || 0), Number(cloudValue.correct || 0)),
        seen: Math.max(Number(localValue.seen || 0), Number(cloudValue.seen || 0))
      };
    }
    const sessions = [cloud.dailySession, local.dailySession].filter(Boolean);
    sessions.sort((a, b) => {
      const dateOrder = String(b.date || '').localeCompare(String(a.date || ''));
      if (dateOrder) return dateOrder;
      if (a.finished !== b.finished) return a.finished ? -1 : 1;
      return Number(b.index || 0) - Number(a.index || 0);
    });
    merged.dailySession = sessions[0] || null;
    merged.settings = { ...(cloud.settings || {}), ...(local.settings || {}) };
    merged.updatedAt = new Date(Math.max(timestamp(local.updatedAt), timestamp(cloud.updatedAt), Date.now())).toISOString();
    return merged;
  }

  function same(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
  }

  function applyCloudRow(row) {
    if (!row?.state || !user) return;
    const local = window.StudyApp.readState();
    const merged = mergeStates(local, row.state);
    const rowRevision = row.updated_at || row.state.updatedAt || '';
    const localWithoutTime = { ...local, updatedAt: '' };
    const mergedWithoutTime = { ...merged, updatedAt: '' };
    const cloudWithoutTime = { ...row.state, updatedAt: '' };
    if (!same(localWithoutTime, mergedWithoutTime)) window.StudyApp.replaceState(merged);
    cloudRevision = rowRevision;
    if (!same(mergedWithoutTime, cloudWithoutTime)) scheduleSave(500);
    showStatus('已连接并自动同步', 'connected');
  }

  async function readCloudRow() {
    const { data, error } = await client.from('study_state')
      .select('user_id,state,updated_at')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error) throw error;
    return data;
  }

  async function uploadMergedState() {
    if (!user || !client) return;
    showStatus('正在同步……', 'working');
    const row = await readCloudRow();
    const local = window.StudyApp.readState();
    const merged = row ? mergeStates(local, row.state) : local;
    const updatedAt = new Date().toISOString();
    merged.updatedAt = updatedAt;
    const { error } = await client.from('study_state').upsert({
      user_id: user.id,
      state: merged,
      updated_at: updatedAt
    }, { onConflict: 'user_id' });
    if (error) throw error;
    cloudRevision = updatedAt;
    if (!same(local, merged)) window.StudyApp.replaceState(merged);
    showStatus('已同步到云端', 'connected');
  }

  function scheduleSave(delay = 900) {
    if (!user || !client) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      syncQueue = syncQueue.catch(() => {}).then(uploadMergedState).catch(error => {
        showStatus(`同步失败：${error.message || error}`, 'error');
      });
    }, delay);
  }

  async function attachUser(nextUser) {
    if (!nextUser || !client) return;
    if (user?.id === nextUser.id && channel) return;
    showAccount(nextUser);
    showStatus('正在载入云端学习数据……', 'working');
    try {
      const row = await readCloudRow();
      if (row) applyCloudRow(row);
      else await uploadMergedState();
      channel?.unsubscribe();
      channel = client.channel(`study-sync-${nextUser.id}`)
        .on('postgres_changes', {
          event: '*', schema: 'public', table: 'study_state',
          filter: `user_id=eq.${nextUser.id}`
        }, payload => {
          if (payload.new?.state && payload.new.updated_at !== cloudRevision) applyCloudRow(payload.new);
        })
        .subscribe((state, error) => {
          if (error) showStatus(`实时连接提示：${error.message || error}`, 'error');
        });
    } catch (error) {
      showStatus(`云端连接失败：${error.message || error}。请检查数据库表和访问规则。`, 'error');
    }
  }

  async function signIn() {
    const email = $('sync-email').value.trim();
    const password = $('sync-password').value;
    if (!email || !password) return showStatus('请填写邮箱和密码。', 'error');
    showStatus('正在登录……', 'working');
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) return showStatus(`登录失败：${error.message}`, 'error');
    await attachUser(data.user);
  }

  async function signUp() {
    const email = $('sync-email').value.trim();
    const password = $('sync-password').value;
    if (!email || password.length < 8) return showStatus('请输入邮箱，并设置至少 8 位密码。', 'error');
    showStatus('正在创建账号……', 'working');
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${location.origin}${location.pathname}` }
    });
    if (error) return showStatus(`创建失败：${error.message}`, 'error');
    if (data.session && data.user) await attachUser(data.user);
    else showStatus('账号申请已提交。请查收验证邮件，验证后回到此页面登录。', 'connected');
  }

  async function signOut() {
    const { error } = await client.auth.signOut();
    if (error) return showStatus(`退出失败：${error.message}`, 'error');
    channel?.unsubscribe();
    channel = null;
    user = null;
    showAccount(null);
    showStatus('已退出。当前设备的本地数据仍保留。');
  }

  if (!config.url || !config.publishableKey) {
    showStatus('自动同步尚未配置。', 'setup');
    note.textContent = '需要先创建 Supabase 项目，并把项目 URL 和 Publishable key 写入 sync-config.js；数据库建表 SQL 在 supabase-schema.sql。';
    $('sync-login').disabled = true;
    $('sync-signup').disabled = true;
    $('sync-email').disabled = true;
    $('sync-password').disabled = true;
    $('sync-now').disabled = true;
    $('sync-logout').disabled = true;
    return;
  }

  if (!window.supabase?.createClient) {
    showStatus('同步组件没有载入，请检查网络后刷新。', 'error');
    return;
  }

  client = window.supabase.createClient(config.url, config.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  note.textContent = '未登录时数据只保存在本机。用同一个邮箱账号登录其他设备后即可同步。';
  showAccount(null);
  $('sync-login').onclick = signIn;
  $('sync-signup').onclick = signUp;
  $('sync-logout').onclick = signOut;
  $('sync-now').onclick = () => {
    syncQueue = syncQueue.catch(() => {}).then(uploadMergedState).catch(error => showStatus(`同步失败：${error.message || error}`, 'error'));
  };
  client.auth.onAuthStateChange((_event, session) => {
    if (session?.user) setTimeout(() => attachUser(session.user), 0);
    else if (!user) showAccount(null);
  });
  client.auth.getSession().then(({ data, error }) => {
    if (error) showStatus(`读取登录状态失败：${error.message}`, 'error');
    else if (data.session?.user) attachUser(data.session.user);
    else showStatus('未登录；此设备数据暂存本机。', 'setup');
  });

  const syncNow = () => { clearTimeout(saveTimer); syncQueue = syncQueue.catch(() => {}).then(uploadMergedState).catch(error => showStatus(`同步失败：${error.message || error}`, 'error')); return syncQueue; };\n  window.CloudSync = { scheduleSave, syncNow };
})();

