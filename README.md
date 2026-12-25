# 新加坡保险考试学习助手

手机和电脑浏览器均可使用的静态网页应用。应用包含 HI 15 章中英术语、每日选择题与打卡、思维导图和模拟考试题库导入。

## 隐私与数据

GitHub Pages 网站可公开访问。登录跨设备同步账号后，术语、掌握情况、打卡、导图、模拟题库和练习记录会保存到 Supabase。未登录时，数据只保存在当前浏览器。

## 配置跨设备同步

1. 创建 Supabase 项目，在 Project Settings > API 中复制 Project URL 和 Publishable key。
2. 在项目 SQL Editor 中运行 `supabase-schema.sql`。表启用行级安全策略，每个账号只能读写自己的学习数据。
3. 把 `sync-config.js` 中的 `url` 和 `publishableKey` 填好。这里仅放 Publishable key；不要放 secret 或 service_role key。
4. 在 Supabase Authentication 的 URL Configuration 中，把 Site URL 和 Redirect URLs 设为 `https://sanyuan1230-luobo.github.io/insurance-study-helper/`。
5. 将更新后的文件发布到 Pages。用户可在应用“备份与导入”页面创建账号并登录；各设备使用同一账号即可自动同步。

首次登录会合并本机和云端已有内容。新增或编辑内容会自动上传，其他已登录设备会收到更新。建议仍定期下载 JSON 备份。

## 题库

可在应用内下载 JSON 模板，并导入 JSON 或 CSV 题库。不要把个人题库或备份文件提交到此仓库。


