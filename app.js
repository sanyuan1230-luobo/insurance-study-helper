const KEY = 'sg-insurance-study-v1';
const EXAMS = ['HI', 'M9', 'M9A', 'RES5'];
const COMMON_VOCABULARY = '常用词汇';
const COMMON_VOCABULARY_TERMS = new Set(['insurer / insurance company','insured person','policyholder / policy owner','proposer / applicant','beneficiary','cover / coverage','benefit','claim','claim payout / claim payment','indemnity','compensation','sum insured','benefit limit / claim limit','premium']);
const INSURANCE_TERMS = '保险术语';
const INSURANCE_TERMS_TERMS = new Set(['insurer / insurance company','policyholder / policy owner','insured / insured person','proposer / applicant','beneficiary','financial needs analysis','advisory process','proposal / application','disclosure','underwriting','acceptance','policy issuance','effective date of cover','premium payment','grace period','policy servicing','endorsement','renewal','claim','claim notification','claim documents','claim assessment','benefit payable','expiry','cancellation','lapse','termination of cover','reinstatement','insurance policy contract','policy schedule','insuring clause / operative clause','general conditions','benefit provisions','exclusions','claim conditions','cover / coverage','sum insured','benefit limit / claim limit','deductible','co-insurance','waiting period']);
const seedTerms = [
  ['HI','Chapter 1','healthcare system','医疗体系；理解政府、服务提供者与个人责任如何共同构成体系'],
  ['HI','Chapter 1','healthcare philosophy','医疗政策理念；总结页列出促进健康、个人责任、基本服务可负担、市场竞争和必要干预等目标'],
  ['HI','Chapter 1','personal responsibility','个人责任；个人应参与维护自身健康，避免过度依赖公共补助或保险'],
  ['HI','Chapter 1','affordability','可负担性；医疗服务费用应尽量让居民负担得起'],
  ['HI','Chapter 1','accessibility','可及性；居民能否获得需要的医疗服务'],
  ['HI','Chapter 1','competition','竞争；通过竞争和市场力量改善服务、提高效率'],
  ['HI','Chapter 1','market failure','市场失灵；必要时政府直接介入医疗领域的理由之一'],
  ['HI','Chapter 1','3 Beyonds','“三超越”改革方向：从医疗走向健康、从医院走向社区、从数量走向价值'],
  ['HI','Chapter 1','primary healthcare','基层医疗服务；新加坡医疗服务的主要类别之一'],
  ['HI','Chapter 1','hospital services','医院服务'],
  ['HI','Chapter 1','aged care services','老年护理服务'],
  ['HI','Chapter 1','MediSave','保健储蓄计划；新加坡中央公积金体系内用于支付合资格医疗费用的医疗储蓄安排'],
  ['HI','Chapter 1','Ministry of Health (MOH)','卫生部（MOH）；负责管理新加坡医疗保健体系的政府部门'],
  ['HI','Chapter 1','embarked on','启动；着手开展。原文指卫生部于 2016 年启动“三个超越”改革方向'],
  ['HI','Chapter 1','features','特点；特征。此处指 Healthier SG 的五项重点措施'],
  ['HI','Chapter 1','Mobilise','动员；组织起来。此处指动员家庭医生参与预防性照护'],
  ['HI','Chapter 1','preventive care','预防性照护；以预防疾病、维护健康为重点的照护'],
  ['HI','Chapter 1','adjustments','调整。此处指健康计划中的生活方式调整'],
  ['HI','Chapter 1','screening','筛查；健康筛查'],
  ['HI','Chapter 1','appropriate vaccinations','适当的疫苗接种；由医生与居民讨论并安排合适的疫苗接种'],
  ['HI','Chapter 1','Activate','动员；促使……开展行动。此处指动员社区伙伴支持健康生活'],
  ['HI','Chapter 1','enrolment','登记；注册。此处指居民参加 Healthier SG 的全国登记活动'],
  ['HI','Chapter 1','commit to','承诺；决定持续……。此处指承诺定期看同一位家庭医生'],
  ['HI','Chapter 1','Establish','建立；设立'],
  ['HI','Chapter 1','enablers','支持条件；支撑要素，例如资讯科技、人力发展和融资政策'],
  ['HI','Chapter 1','Primary','基层的。原文完整概念为 Primary healthcare services and facilities（基层医疗服务及设施）'],
  ['HI','Chapter 1','decisive changes','重要改革；关键性改变'],
  ['HI','Chapter 1','expand subsidy coverage','扩大补贴覆盖面；让更多患者符合补贴资格或获得补贴'],
  ['HI','Chapter 1','For instance','例如；举例来说'],
  ['HI','Chapter 1','granted','获得；获准。此处指患者获得补贴'],
  ['HI','Chapter 1','revised means-tested','经修订的、按经济状况审查的；补贴资格或金额依据经济状况评估'],
  ['HI','Chapter 1','frameworks','框架；制度框架'],
  ['HI','Chapter 1','implemented','实施；落实'],
  ['HI','Chapter 1','acute hospital (AH)','急症医院（AH）'],
  ['HI','Chapter 1','specialist outpatient clinic (SOC)','专科门诊诊所（SOC）'],
  ['HI','Chapter 1','initiatives','举措；措施'],
  ['HI','Chapter 2','medical expense insurance','医疗费用保险；主要针对治疗或护理费用的报销型保障'],
  ['HI','Chapter 2','reimbursement basis','报销方式；按符合条件的实际费用，在保单限额内赔付'],
  ['HI','Chapter 2','reimbursement','费用报销；按合资格的实际医疗费用和保单规则给付，受免赔额、共付比例及限额约束'],
  ['HI','Chapter 2','inpatient expenses','住院费用'],
  ['HI','Chapter 2','outpatient expenses','门诊费用'],
  ['HI','Chapter 2','Major Outpatient Treatment (MOT)','重大门诊治疗；医疗费用保险的一类保障'],
  ['HI','Chapter 2','deductible','免赔额；保险给付前由被保险人自行承担的固定金额，具体按保单规则计算'],
  ['HI','Chapter 2','co-insurance','共同保险；达到免赔额后，符合条件费用仍可能由被保险人分担一定比例'],
  ['HI','Chapter 2','pro-ration factor','按比例调整因子；例如病房等级与实际住院等级不符时，可能按条款调整可赔金额'],
  ['HI','Chapter 2','annual limit','年度限额；一个保单年度内可赔付金额的上限'],
  ['HI','Chapter 2','lifetime limit','终身限额；保单有效期间累计赔付的上限'],
  ['HI','Chapter 2','event limit','单次事件限额；针对一次疾病或伤害的最高赔付额'],
  ['HI','Chapter 2','waiting period','等待期；等待期内某些保障或索赔尚未生效，意外伤害可能另有规则'],
  ['HI','Chapter 2','pre-existing condition','既往病症；投保前已存在的病症，可能受除外或等待条款约束'],
  ['HI','Chapter 2','exclusion','除外责任；保单不承担的项目或情形'],
  ['HI','Chapter 2','renewability','续保性；说明续保安排及保险人能否终止保单，须按产品条款理解'],
  ['HI','Chapter 2','underwriting','核保；保险人根据申请资料评估风险'],
  ['HI','Chapter 2','coordination of benefits','保障协调；多来源赔付合计不应超过实际医疗费用'],
  ['HI','Chapter 2','claim form','索赔表'],
  ['HI','Chapter 2','physician’s statement','医生证明 / 医生陈述'],
  ['HI','Chapter 2','discharge summary','出院摘要'],
  ['HI','Chapter 2','original medical bills','医疗费用原始账单'],
  ['HI','Chapter 1',"Singapore Government’s healthcare philosophy",'新加坡政府医疗理念的重点目标'],
  ['HI','Chapter 1','Three key strategies for Healthcare 2020 Masterplan','Healthcare 2020 总体规划的三项策略'],
  ['HI','Chapter 1','Beyond Healthcare 2020','Beyond Healthcare 2020 的改革方向'],
  ['HI','Chapter 1','Affordable Care in Singapore','新加坡医疗服务的可负担性安排'],
  ['HI','Chapter 2','stand-alone policy','独立保单；不依附于其他主保单'],
  ['HI','Chapter 2','choice of plans','计划选择；投保人可按需要和预算选方案'],
  ['HI','Chapter 2','family coverage','家庭保障；可按条款把符合条件的家庭成员纳入'],
  ['HI','Chapter 2','covered charges','受保费用；保单列明并按限额承担的费用'],
  ['HI','Chapter 2','geographical limit','地域限制；保障适用的地区和居住条件'],
  ['HI','Chapter 2','age limits','年龄限制；投保年龄或续保年龄条件'],
  ['HI','Chapter 2','premium rate','保费费率；常按年龄组等因素厘定，可能随年龄变化'],
  ['HI','Chapter 2','guaranteed renewability','保证续保；满足缴费条件时按条款续保'],
  ['HI','Chapter 2','coordination of benefits','保障协调；多处赔付总额受实际费用限制'],
  ['HI','Chapter 2','group underwriting','团体核保；以团体整体资料评估风险'],
  ['HI','Chapter 2','citizenship factor','公民身份因素；可能影响政府补贴后可赔金额'],
  ['HI','Chapter 2','claim documents','索赔文件；支持保险人审核索赔的资料'],

  ['HI','Chapter 3','Group Hospital and Surgical (GHS) Insurance','团体住院与手术保险'],
  ['HI','Chapter 3','group eligibility criteria','团体承保资格；判断团体能否申请团体保险的条件'],
  ['HI','Chapter 3','master contract','主合同；团体保单通常由雇主或团体与保险人订立'],
  ['HI','Chapter 3','actively-at-work clause','在职工作条款；通常要求员工在符合条件时实际在岗'],
  ['HI','Chapter 3','compulsory (non-contributory) plan','强制参加且员工通常不分担保费的团体计划'],
  ['HI','Chapter 3','voluntary (contributory) plan','自愿参加且员工可能分担保费的团体计划'],
  ['HI','Chapter 3','migrant worker medical insurance','外籍劳工医疗保险；雇主按规定为相关员工安排的保障'],
  ['HI','Chapter 3','individual medical expense insurance','个人医疗费用保险；为个人签发保单'],
  ['HI','Chapter 3','group medical expense insurance','团体医疗费用保险；由雇主或团体为成员安排'],
  ['HI','Chapter 3','eligibility (group insurance)','团体资格；团体成员须满足加入条件'],
  ['HI','Chapter 3','contract (group insurance)','合同结构；个人保单与团体主合同的区别'],
  ['HI','Chapter 3','choice of plan (group insurance)','计划选择；团体员工选择保障的权利或限制'],
  ['HI','Chapter 3','termination of cover (group insurance)','团体保障终止；例如离开团体或达到条款规定条件'],
  ['HI','Chapter 3','unit-related premium','单位相关保费；团体保费常按员工类别或单位计算'],
  ['HI','Chapter 3','Portable Medical Benefits Scheme (PMBS)','可携式医疗福利计划；雇主可额外缴款帮助员工安排个人医疗保障'],
  ['HI','Chapter 3','Transferable Medical Insurance Scheme (TMIS)','可转移医疗保险计划；员工换工作时可在条件下延续团体医疗保障'],
  ['HI','Chapter 3','continuation benefit','延续保障；离职后在规定期间继续享有保障'],
  ['HI','Chapter 3','transferability benefit','可转移保障；换雇主后按条件衔接保障'],
  ['HI','Chapter 3','Group Insurance Fact-Finding Form (GIFF)','团体保险事实调查表；收集团体投保资料'],
  ['HI','Chapter 3','Integrated Shield Plan (IP)','综合健保计划；在 MediShield Life 基础上增加私人保险保障'],
  ['HI','Chapter 3','ad-hoc MediSave contribution','临时保健储蓄缴款；雇主额外缴入员工 MediSave 的款项'],
  ['HI','Chapter 3','portion','部分／份额；此处指失能造成的收入损失部分。'],
  ['HI','Chapter 3','incapacitated','失去工作能力的；因事故或疾病而无法工作的状态。'],
  ['HI','Chapter 3','subject to certain conditions','受特定条件限制；是否适用须符合保单或计划规定。'],
  ['HI','Chapter 3','Differentiate','区分；辨别两种保障或给付的不同。'],
  ['HI','Chapter 3','serves to accelerate','起到提前给付的作用；此处指加快支付寿险身故给付。'],
  ['HI','Chapter 3','alleviate','减轻；缓解财务负担或困难。'],
  ['HI','Chapter 3','burden','负担；此处指失能给家庭带来的经济压力。'],
  ['HI','Chapter 3','dependants','受抚养人／家属；经济上依赖被保险人的人。'],
  ['HI','Chapter 3','instalments','分期付款；分多次支付的款项。'],
  ['HI','Chapter 3','lump sum','一次性总额；一次支付的整笔金额。'],
  ['HI','Chapter 3','as specified','按所列明／约定；以保单或计划规定为准。'],
  ['HI','Chapter 3','extent','程度／范围；此处指被保险人还能履行职责的程度。'],
  ['HI','Chapter 3','fulfil','履行；完成职业职责或要求。'],
  ['HI','Chapter 3','limbs','四肢；手臂和腿。'],
  ['HI','Chapter 3','incorporated','纳入／附加；此处指该保障并入寿险保单。'],
  ['HI','Chapter 3','maximum sum assured','最高保额；保单可设定的保险金额上限。'],
  ['HI','Chapter 3','sum assured','保险金额／保额；保单约定的保险金额。'],
  ['HI','Chapter 3','pegged to','与……挂钩；按某项数值确定或调整。'],
  ['HI','Chapter 3','salary','薪金；雇员从工作中取得的工资收入。'],
  ['HI','Chapter 3','escalation benefit','递增给付；按约定逐年提高的保险给付。'],
  ['HI','Chapter 3','partial disability benefit','部分失能给付；被保险人恢复部分工作能力但收入仍受影响时的给付。'],
  ['HI','Chapter 3','deferred/elimination period','递延期／等待期；失能后给付开始前须经过的期间。'],
  ['HI','Chapter 3','is bundled with','与……捆绑提供；此处指保障并入寿险保单。'],
  ['HI','Chapter 3','immediately prior','紧接……之前；此处指失能发生前的收入期间。'],
  ['HI','Chapter 3','ceiling','上限；给付或收入保障可达到的最高金额。'],
  ['HI','Chapter 3','grant','给予／核定；此处指保险人给予较低的收入替代比例。'],
  ['HI','Chapter 3','incentive','激励；促使被保险人复工的动力。'],

  ['HI','Chapter 4','severe disability','严重失能；按保单定义达到严重失能程度。'],
  ['HI','Chapter 4','modified own occupation disability','修订本职工作失能定义；依据被保险人能否从事相近或适合职业判断失能。'],
  ['HI','Chapter 4','recovers from','从……中恢复；此处指从完全失能中恢复。'],
  ['HI','Chapter 4','perform some major duties','履行部分主要职责；部分失能定义中的工作能力要求。'],
  ['HI','Chapter 4','linked claims','关联索赔；复发索赔可能视为前次索赔的延续。'],
  ['HI','Chapter 4','cause','原因；此处指导致失能的相同或相关原因。'],
  ['HI','Chapter 4','re-commence','重新开始；此处指重新开始支付保险给付。'],
  ['HI','Chapter 4','relapse','复发；病情或失能缓解后再次出现。'],
  ['HI','Chapter 4','episode','一次发作／一次失能事件；用于计算给付期。'],
  ['HI','Chapter 4','any one episode','任一单次失能事件；计算一次失能给付的期间。'],
  ['HI','Chapter 4','pre-benefit period','给付前等待期；开始支付失能给付前须经过的期间。'],
  ['HI','Chapter 4','duration','持续时间；此处指索赔或失能持续的时间。'],
  ['HI','Chapter 4','frequency','发生频率；此处指索赔发生的次数或频繁程度。'],
  ['HI','Chapter 4','material duties','主要职责；职业中重要或实质性的工作职责。'],
  ['HI','Chapter 4','gainful occupation','有收入的职业；可获得报酬的工作。'],
  ['HI','Chapter 4','restrictive definition','较严格的定义；对失能认定设定较严格条件的定义。'],
  ['HI','Chapter 4','mobility','移动能力；日常生活中在室内移动的能力。'],
  ['HI','Chapter 4','transferring','转移身体的能力；例如在床、椅子或轮椅之间转移。'],
  ['HI','Chapter 4','eligibility criteria','资格条件；符合保险给付资格必须满足的要求。'],
  ['HI','Chapter 4','in force','有效；保单保障仍然生效。'],
  ['HI','Chapter 4','as stated in the policy','如保单所列；按保单载明的条件或年龄执行。'],
  ['HI','Chapter 4','expiry age','保障终止年龄；保单列明保障到期或终止的年龄。'],
  ['HI','Chapter 4','compensation','补偿／赔偿；此处指工伤补偿保险给付。'],
  ['HI','Chapter 4','due to','由于；表示某事由某原因造成。'],
  ['HI','Chapter 4','rehabilitation expense benefit','康复费用给付；按条款补偿参加康复计划产生的费用。'],
  ['HI','Chapter 4','hedge against inflation','对冲通胀；帮助给付金额抵御通货膨胀影响。'],
  ['HI','Chapter 4','had since found','之后已经找到；此处描述失能后重新找到工作。'],
  ['HI','Chapter 4','clerk','文员；从事办公室文书工作的员工。'],
  ['HI','Chapter 4','over-insuring','过度投保；保障金额过高，可能超过实际收入或合理保障需要。'],
  ['HI','Chapter 4','engaged','从事／受雇于；此处指从事某种职业或工作。'],
  ['HI','Chapter 4','features','特点；保险产品或保单的主要特征。'],
  ['HI','Chapter 4','issued','签发；由保险公司正式出具保单。'],
  ['HI','Chapter 4','may be level','可以是固定水平的；此处指给付金额可维持固定水平。'],
  ['HI','Chapter 4','a given rate','规定比率；按约定费率或比例计算。'],
  ['HI','Chapter 4','level premium','均衡保费；通常在约定期间保持水平的保费安排。'],
  ['HI','Chapter 4','provision','条款／规定；保单中规定权利、义务或处理方式的内容。'],
  ['HI','Chapter 4','non-cancellable','不可取消的；保险公司不能按一般情况取消该保单，具体依条款。'],
  ['HI','Chapter 4','surrender value','退保价值；终止保单时按合同可能返还的金额。'],
  ['HI','Chapter 4','return the policy','退回保单；此处指退还保单并申请取消。'],
  ['HI','Chapter 4','assignment','转让／让与；把保单权利或利益转给他人。'],
  ['HI','Chapter 4','No assignment is allowed','不允许转让；不得把保单权利或利益转给第三方。'],
  ['HI','Chapter 4','a third-party policy','第三方保单；投保人和被保险人不是同一人的保单。'],
  ['HI','Chapter 4','lapse','失效；此处指未在宽限期内缴费而导致保单失效。'],
  ['HI','Chapter 4','30 days’ grace period','30 天宽限期；保费到期后可在规定的 30 天内补缴。'],
  ['HI','Chapter 4','computerised payslip','电脑／电子工资单；用于证明受雇收入的工资单。'],
  ['HI','Chapter 4','Notice of Assessment','税务评估通知书（NOA）；IRAS 发出的个人税务评估文件。'],
  ['HI','Chapter 4','CPF Statement','中央公积金账户结单；显示 CPF 账户缴款和余额等信息的文件。'],
  ['HI','Chapter 4','large amount questionnaire','大额给付问卷；保险人针对较高拟投保给付金额要求填写的补充问卷。'],
  ['HI','Chapter 4','medical test report','医疗检测报告；用于核保的检查或化验结果。'],
  ['HI','Chapter 4','medical examination report','体检报告；医生或医疗机构出具的身体检查报告。'],
  ['HI','Chapter 4','audited company accounts','经审计的公司账目；自雇人士可能需要提交的财务证明材料。'],
  ['HI','Chapter 4','Disability Income Insurance','失能收入保险；因失能不能工作时补偿部分收入'],
  ['HI','Chapter 4','Total and Permanent Disability (TPD) Benefit','完全及永久残疾给付；达到保单定义时给付的残疾保障'],
  ['HI','Chapter 4','total disability','完全失能；按保单定义无法履行相应工作职责'],
  ['HI','Chapter 4','partial disability','部分失能；恢复部分工作能力但收入仍受影响'],
  ['HI','Chapter 4','recurrent disability','复发性失能；同类失能复发时依条款衔接理赔'],
  ['HI','Chapter 4','linked claims','关联索赔；符合条件的复发索赔可能与前次合并处理'],
  ['HI','Chapter 4','benefit period','给付期；一次失能最多可领取给付的期间'],
  ['HI','Chapter 4','deferred / elimination period','等待给付期；失能开始后须经过的等待时间'],
  ['HI','Chapter 4','own occupation definition','本职工作定义；以被保险人自己的职业职责判断失能'],
  ['HI','Chapter 4','modified own occupation','修订本职工作定义；按相近职业或合理工作能力判断'],
  ['HI','Chapter 4','any occupation definition','任何职业定义；以是否能从事任何适合职业判断失能'],
  ['HI','Chapter 4','severe disability definition','严重失能定义；以日常生活活动能力严重受限等条件判断'],
  ['HI','Chapter 4','total disability benefit','完全失能给付；完全失能时按月支付的主要利益'],
  ['HI','Chapter 4','partial disability benefit','部分失能给付；收入减少或部分失能时按公式给付'],
  ['HI','Chapter 4','rehabilitation expense benefit','康复费用给付；按条款补偿康复相关费用'],
  ['HI','Chapter 4','escalation benefit','递增给付；按约定逐年增加残疾给付'],
  ['HI','Chapter 4','waiver of premium benefit','豁免保费给付；符合条件的失能期间免缴保费'],
  ['HI','Chapter 4','disability income limitation clause','失能收入限制条款；限制保险金与其他收入合计'],
  ['HI','Chapter 4','occupational class','职业类别；保险人按职业风险分类核保'],
  ['HI','Chapter 4','income replacement ratio','收入替代比例；给付通常按收入的一定比例设置'],
  ['HI','Chapter 4','individual disability income insurance','个人失能收入保险'],
  ['HI','Chapter 4','group disability income insurance','团体失能收入保险'],
  ['HI','Chapter 4','claim notification period','索赔通知期限；须在规定时间通知保险人'],
  ['HI','Chapter 4','claimant’s statement','索赔人声明；由被保险人填写的索赔资料'],
  ['HI','Chapter 4','attending physician’s statement','主治医生证明；医生提供的病情和失能资料'],
  ['HI','Chapter 4','medical certificates','医疗证明文件'],
  ['HI','Chapter 4','income evidence','收入证明；用于核实投保收入和给付基础'],
  ['HI','Chapter 4','claim limitation clause','索赔限制条款；避免不同收入来源造成重复补偿'],

  ['HI','Chapter 5','Long-Term Care Insurance (LTC)','长期护理保险；为长期失去独立生活能力者提供护理费用支持'],
  ['HI','Chapter 5','service-based policy','服务费用型长期护理保单；按符合条件的护理费用报销'],
  ['HI','Chapter 5','disability-based policy','失能触发型长期护理保单；达到失能条件后按约定给付'],
  ['HI','Chapter 5','Activities of Daily Living (ADLs)','日常生活活动；评估独立生活能力的六项基本活动'],
  ['HI','Chapter 5','washing','洗澡 / 清洁身体能力'],
  ['HI','Chapter 5','dressing','穿衣能力'],
  ['HI','Chapter 5','feeding','进食能力'],
  ['HI','Chapter 5','toileting','如厕能力'],
  ['HI','Chapter 5','mobility','室内移动能力'],
  ['HI','Chapter 5','transferring','在床、椅子等位置间转移身体的能力'],
  ['HI','Chapter 5','deferred period (LTC)','长期护理等待期；符合失能条件后给付开始前的等待时间'],
  ['HI','Chapter 5','benefit payment term','给付缴费期；保费缴纳安排与给付期间的关系'],
  ['HI','Chapter 5','ElderShield','新加坡长期护理保障计划之一'],
  ['HI','Chapter 5','CareShield Life','新加坡长期护理保障计划，按失能条件提供长期给付'],
  ['HI','Chapter 5','MediSave Care','符合条件时可从 MediSave 提取资金用于长期护理'],
  ['HI','Chapter 5','Interim Disability Assistance Programme for the Elderly (IDAPE)','年长人士临时失能援助计划'],
  ['HI','Chapter 5','ElderFund','面向严重失能且经济困难长者的援助计划'],

  ['HI','Chapter 6','Critical Illness (CI) Insurance','重大疾病保险；确诊符合定义的疾病后按条款给付'],
  ['HI','Chapter 6','LIA Critical Illness Framework','新加坡人寿保险协会重大疾病定义框架'],
  ['HI','Chapter 6','critical illness definition','重大疾病定义；决定疾病是否符合保单给付条件'],
  ['HI','Chapter 6','survival period','生存期；确诊后须生存至规定时间才符合给付条件'],
  ['HI','Chapter 6','waiting period (CI)','重大疾病等待期；保单生效后特定期间内疾病可能不受保'],
  ['HI','Chapter 6','acceleration benefit','提前给付型重大疾病保障；给付后可能减少寿险保额'],
  ['HI','Chapter 6','additional benefit','额外给付型重大疾病保障；在基本寿险外另设给付'],
  ['HI','Chapter 6','severity-based critical illness plan','按疾病严重程度分阶段给付的重大疾病计划'],
  ['HI','Chapter 6','early critical illness','早期重大疾病；疾病早期阶段符合定义时可触发给付'],
  ['HI','Chapter 6','intermediate critical illness','中期重大疾病'],
  ['HI','Chapter 6','severe critical illness','严重阶段重大疾病'],
  ['HI','Chapter 6','multiple-pay CI plan','多次给付重大疾病计划；可按条款对多次疾病事件给付'],
  ['HI','Chapter 6','CI rider','重大疾病附加险；附加于基本寿险保单的 CI 保障'],
  ['HI','Chapter 6','pre-authorisation','预先授权；治疗前确认程序是否符合保障安排'],
  ['HI','Chapter 6','CI claim documents','重大疾病索赔文件；通常包括医生资料和诊断证明'],

  ['HI','Chapter 7','Hospital Cash (Income) Insurance','住院现金保险；按住院天数支付约定现金津贴'],
  ['HI','Chapter 7','hospital cash rider','住院现金附加险'],
  ['HI','Chapter 7','hospital confinement','住院留院；按保单定义在医院连续住院'],
  ['HI','Chapter 7','per-day hospitalisation benefit','每日住院津贴'],
  ['HI','Chapter 7','maximum days payable','最多可领取津贴的住院天数'],
  ['HI','Chapter 7','no-claim discount','无索赔折扣；符合条件时下次续保保费可获折扣'],
  ['HI','Chapter 7','Maternity Insurance','孕产保险；为孕期并发症或新生儿特定状况提供保障'],
  ['HI','Chapter 7','maternity complications','妊娠并发症'],
  ['HI','Chapter 7','congenital illness','先天性疾病'],
  ['HI','Chapter 7','travel insurance medical benefits','旅游保险医疗利益；可包括医疗费用、住院津贴等'],
  ['HI','Chapter 7','emergency medical evacuation','紧急医疗撤离'],
  ['HI','Chapter 7','repatriation','遗体或伤病人员送返安排；按保单范围理解'],
  ['HI','Chapter 7','Group Dental Insurance','团体牙科保险'],
  ['HI','Chapter 7','Schedule of Allowances','给付项目表；列明牙科服务可赔项目和限额'],
  ['HI','Chapter 7','overall limit','总限额；一段期间内所有相关索赔的最高金额'],
  ['HI','Chapter 7','dental panel','牙科服务网络；可按计划直接结算或指定服务'],
  ['HI','Chapter 7','itemised bills','分项账单；逐项列明治疗和费用的账单'],

  ['HI','Chapter 8','Managed Healthcare (MHC)','管理式医疗；通过医疗服务网络管理可及性、费用和质量'],
  ['HI','Chapter 8','Managed Healthcare Organisation (MHCO)','管理式医疗服务组织；与医生和机构组成医疗网络'],
  ['HI','Chapter 8','capitation','按人头付费；按成员人数定期支付固定金额'],
  ['HI','Chapter 8','discounted fee-for-service','折扣按服务付费；按服务收费但以协商折扣结算'],
  ['HI','Chapter 8','salary payment method','薪酬支付方式；医疗人员领取固定工资'],
  ['HI','Chapter 8','fee schedule','费用表；规定各类医疗服务的最高可报销金额'],
  ['HI','Chapter 8','Health Maintenance Organisation (HMO)','健康维护组织；强调网络内基层和转诊管理的医疗计划'],
  ['HI','Chapter 8','Preferred Provider Organisation (PPO)','优选服务提供者组织；使用网络内服务可享优惠'],
  ['HI','Chapter 8','Point-of-Service (POS) plan','服务点计划；结合网络内外医疗服务选择'],
  ['HI','Chapter 8','provider choice','医疗提供者选择；计划对就医机构选择的控制程度'],
  ['HI','Chapter 8','co-payment','共同支付；被保险人按约定分担一部分费用'],
  ['HI','Chapter 8','MHC claim procedure','管理式医疗索赔流程；可能由服务机构与 MHCO 直接处理'],
  ['HI','Chapter 8','out-of-network provider','网络外医疗提供者；不在计划签约服务网络内的机构'],

  ['HI','Chapter 9','Singapore healthcare financing system','新加坡医疗融资体系；由补贴、保险、储蓄和安全网共同构成'],
  ['HI','Chapter 9','government healthcare subsidies','政府医疗补贴；降低符合资格者的医疗支出'],
  ['HI','Chapter 9','means-tested subsidy','经济状况审查补贴；按收入或家庭情况确定补助水平'],
  ['HI','Chapter 9','MediSave','保健储蓄账户；CPF 成员为医疗及相关费用积累的储蓄'],
  ['HI','Chapter 9','Community Health Assist Scheme (CHAS)','社区医疗援助计划；符合资格者在参与诊所获得补贴'],
  ['HI','Chapter 9','withdrawal limit','提取限额；MediSave 可用于特定医疗费用的上限'],
  ['HI','Chapter 9','Additional Withdrawal Limit (AWL)','额外提取限额；在适用条件下可增加 MediSave 使用额度'],
  ['HI','Chapter 9','distribution of MediSave upon demise','成员去世后 MediSave 余额的分配'],
  ['HI','Chapter 9','MediShield Life','新加坡全民基本住院保险计划'],
  ['HI','Chapter 9','deductible (MediShield Life)','MediShield Life 赔付前由成员承担的固定金额'],
  ['HI','Chapter 9','co-insurance (MediShield Life)','达到免赔额后由成员分担的合资格费用比例'],
  ['HI','Chapter 9','Integrated Shield Plan (IP)','综合健保计划；私人保险公司提供的额外住院保障'],
  ['HI','Chapter 9','Standard IP','标准综合健保计划；标准化的 IP 保障选项'],
  ['HI','Chapter 9','IP rider','综合健保计划附加险；可补充部分自付费用但受规则限制'],
  ['HI','Chapter 9','risk loading','风险加费；因既往病症等因素增加的保费'],
  ['HI','Chapter 9','switching insurer','转换保险公司；更换 IP 保险人时可能重新核保'],
  ['HI','Chapter 9','pre-authorisation for IP','综合健保计划预先授权'],
  ['HI','Chapter 9','Letter of Guarantee (LOG)','担保函；保险人向医院提供的费用担保安排'],
  ['HI','Chapter 9','ElderShield Supplement','ElderShield 补充保障'],
  ['HI','Chapter 9','CareShield Life Supplement','CareShield Life 补充保障'],
  ['HI','Chapter 9','Pioneer Generation Package','建国一代配套；面向符合资格长者的医疗支持'],
  ['HI','Chapter 9','Merdeka Generation Package','立国一代配套；面向符合资格群体的医疗支持'],
  ['HI','Chapter 9','IDAPE payout','IDAPE 失能援助给付'],
  ['HI','Chapter 9','MediFund','政府医疗安全网；帮助经济困难者支付医疗费用'],
  ['HI','Chapter 9','ElderFund','长期护理经济援助计划'],
  ['HI','Chapter 9','premium subsidy','保费补贴；政府帮助符合资格者承担保费'],
  ['HI','Chapter 9','Integrated Shield Plan claim payout','IP 索赔给付；按费用、免赔额、共同保险和比例调整计算'],
  ['HI','Chapter 9','pre-authorisation claim process','预先授权与出院理赔流程'],
  ['HI','Chapter 9','MediSave premium payment','使用 MediSave 支付合资格保险保费'],

  ['HI','Chapter 10','health insurance policy contract','健康保险合同；约定保障、条件、责任与除外事项'],
  ['HI','Chapter 10','policy schedule','保单明细表；列出个人保单信息、保障和限额'],
  ['HI','Chapter 10','insuring clause','承保条款；说明保险人在哪些条件下承担给付责任'],
  ['HI',COMMON_VOCABULARY,'insurer / insurance company','保险人／保险公司；承保并按保单承担责任的一方。官方总结主要用 insurer'],
  ['HI',COMMON_VOCABULARY,'insured person','被保险人／受保人（insured）；其风险受到保单保障的人，可与 policy owner 为同一人或不同人'],
  ['HI',COMMON_VOCABULARY,'policyholder / policy owner','保单持有人；拥有保单并负责缴费、行使合同权利的人。官方总结将 policyholder 与 policy owner 并列使用，也出现 policyowner 连写；和被保险人可以是同一人或不同人'],
  ['HI',COMMON_VOCABULARY,'proposer / applicant','投保申请人；提出保险申请的人。申请阶段用语，不一定已成为保单持有人或被保险人'],
  ['HI',COMMON_VOCABULARY,'beneficiary','受益人；按保单指定领取保险金的人，不等同于被保险人'],
  ['HI',COMMON_VOCABULARY,'cover / coverage','保障／承保范围；说明保单保障哪些风险、费用或情形。cover 常作动词，coverage 常作名词'],
  ['HI',COMMON_VOCABULARY,'benefit','保险给付／保险利益；保单约定的给付项目或利益，具体条件和金额看条款'],
  ['HI',COMMON_VOCABULARY,'claim','理赔申请／索赔；向保险人提出给付请求。make/file a claim 表示提出理赔'],
  ['HI',COMMON_VOCABULARY,'claim payout / claim payment','理赔给付／理赔付款；保险人审核后实际支付的赔款。payout 强调给付结果，payment 强调付款'],
  ['HI','Chapter 10','claim amount','理赔金额；就某项索赔申请或核定的金额，不一定等于最终实际赔付款'],
  ['HI',COMMON_VOCABULARY,'indemnity','损失补偿／补偿原则；给付以弥补实际损失为核心，通常不能借保险获利'],
  ['HI',COMMON_VOCABULARY,'compensation','补偿／赔偿；对损失或伤害进行补偿的泛称，不等于所有保单给付都按 indemnity 计算'],
  ['HI',COMMON_VOCABULARY,'sum insured','保险金额／保额；保单列明的保险金额，不代表每次理赔都必然支付该全额'],
  ['HI',COMMON_VOCABULARY,'benefit limit / claim limit','给付限额／理赔限额；某项给付或理赔可支付的最高金额'],
  ['HI',COMMON_VOCABULARY,'premium','保费；投保人为取得保险保障而按约定缴纳的费用'],

  ['HI',INSURANCE_TERMS,'financial needs analysis','财务需求分析；了解客户的保障需要、预算、资源和保障缺口'],
  ['HI',INSURANCE_TERMS,'advisory process','咨询流程；收集并分析客户情况，说明适合的保障建议'],
  ['HI',INSURANCE_TERMS,'proposal / application','投保申请；申请人向保险公司提交的投保资料和请求'],
  ['HI',INSURANCE_TERMS,'disclosure','披露／如实告知；提供与投保及风险评估有关的重要资料'],
  ['HI',INSURANCE_TERMS,'underwriting','核保；保险公司评估风险并决定是否承保及适用条件'],
  ['HI',INSURANCE_TERMS,'acceptance','接受投保申请；保险公司同意按确定条件承保'],
  ['HI',INSURANCE_TERMS,'policy issuance','签发保单；保险公司正式出具保单合同文件'],
  ['HI',INSURANCE_TERMS,'effective date of cover','保障生效日；保单保障开始适用的日期，以合同约定为准'],
  ['HI',INSURANCE_TERMS,'premium payment','缴纳保费；按保单约定缴费以取得或维持保障'],
  ['HI',INSURANCE_TERMS,'grace period','宽限期；保费到期后，条款允许补缴的规定期间'],
  ['HI',INSURANCE_TERMS,'policy servicing','保单服务；保单生效后的查询、资料更新和日常维护'],
  ['HI',INSURANCE_TERMS,'endorsement','批单；附加、修改或补充保单内容的书面文件'],
  ['HI',INSURANCE_TERMS,'renewal','续保；按合同及续保条件延续保障'],
  ['HI',INSURANCE_TERMS,'claim','理赔申请／索赔；向保险公司提出给付请求'],
  ['HI',INSURANCE_TERMS,'claim notification','理赔通知；按条款要求及时告知保险公司发生了索赔事件'],
  ['HI',INSURANCE_TERMS,'claim documents','理赔材料；供保险公司审核索赔的表格、证明和账单等资料'],
  ['HI',INSURANCE_TERMS,'claim assessment','理赔审核；核对事故、保障条件、限额和应付金额'],
  ['HI',INSURANCE_TERMS,'benefit payable','应付保险金／可给付利益；符合保单条件后保险公司应支付的金额或利益'],
  ['HI',INSURANCE_TERMS,'expiry','期满；保单保障在约定期限结束'],
  ['HI',INSURANCE_TERMS,'cancellation','取消／撤销；依保单规则结束保单'],
  ['HI',INSURANCE_TERMS,'lapse','失效；常指未按要求缴费等原因导致保单保障中断'],
  ['HI',INSURANCE_TERMS,'termination of cover','保障终止；保单约定的保障结束情形'],
  ['HI',INSURANCE_TERMS,'reinstatement','复效；符合条件时恢复已失效保单的保障'],
  ['HI',INSURANCE_TERMS,'insurer / insurance company','保险人／保险公司；承保并按保险合同承担约定责任的一方'],
  ['HI',INSURANCE_TERMS,'policyholder / policy owner','保单持有人／投保人；拥有保单合同权利并通常负责缴费的人'],
  ['HI',INSURANCE_TERMS,'insured / insured person','被保险人；其生命、健康或其他风险受到保单保障的人'],
  ['HI',INSURANCE_TERMS,'proposer / applicant','投保申请人；提出保险申请的人，申请阶段不一定已成为保单持有人或被保险人'],
  ['HI',INSURANCE_TERMS,'beneficiary','受益人；按保单指定领取保险金的人'],
  ['HI',INSURANCE_TERMS,'insurance policy contract','保险合同；约定保险双方权利、义务、保障和限制的合同'],
  ['HI',INSURANCE_TERMS,'policy schedule','保单资料表／明细表；列出保单号码、计划、期间、保费和保障限额等信息'],
  ['HI',INSURANCE_TERMS,'insuring clause / operative clause','承保条款；说明承保范围及保险公司在什么条件下承担给付责任'],
  ['HI',INSURANCE_TERMS,'general conditions','一般条款／一般条件；规定保单适用的共同要求和双方权利义务'],
  ['HI',INSURANCE_TERMS,'benefit provisions','保险利益条款／给付条款；说明保障项目、给付条件和给付方式'],
  ['HI',INSURANCE_TERMS,'exclusions','除外责任；保单明确不予承保或不予给付的情况'],
  ['HI',INSURANCE_TERMS,'claim conditions','理赔条件；提出及获得理赔时必须满足的合同要求'],
  ['HI',INSURANCE_TERMS,'cover / coverage','保障／承保范围；保单承保的风险、费用或情形'],
  ['HI',INSURANCE_TERMS,'sum insured','保险金额／保额；保单列明的保险金额，不代表每次都会全额给付'],
  ['HI',INSURANCE_TERMS,'benefit limit / claim limit','给付限额／理赔限额；某项保障或索赔可支付的最高金额'],
  ['HI',INSURANCE_TERMS,'deductible','免赔额；保险公司开始计算给付前通常由被保险人先承担的金额'],
  ['HI',INSURANCE_TERMS,'co-insurance','共同保险／共付比例；符合条件的费用由保险人与被保险人按约定比例分担'],
  ['HI',INSURANCE_TERMS,'waiting period','等待期；保单生效后某些保障开始适用前必须经过的期间']
  ['HI','Chapter 10','rider','附加险／附加保障；附加在主保单上的保障，适用其自身条款和限额'],
  ['HI','Chapter 10','accident','意外事故；保单按定义认定的外来突发事件'],
  ['HI','Chapter 10','day of hospital confinement','住院日；按保单规则计算的住院日'],
  ['HI','Chapter 10','registered medical practitioner','注册医疗执业者'],
  ['HI','Chapter 10','medically necessary service','医疗必需服务；符合诊断和治疗需要的医疗服务'],
  ['HI','Chapter 10','period of hospital confinement','住院期间；连续住院或符合条件住院事件的计算区间'],
  ['HI','Chapter 10','reasonable expenses','合理费用；符合治疗需要和当地医疗收费标准的费用'],
  ['HI','Chapter 10','pre-hospitalisation benefits','住院前检查和治疗利益；按条款规定时间范围承保'],
  ['HI','Chapter 10','per policy year limit','每保单年度限额'],
  ['HI','Chapter 10','entire contract clause','完整合同条款；保单及列明附件共同构成合同'],
  ['HI','Chapter 10','effective date of cover','保障生效日'],
  ['HI','Chapter 10','premium clause','保费条款；规定缴费时间、宽限期和未缴后果'],
  ['HI','Chapter 10','free-look period','冷静期；收到保单后可在规定期间审阅并申请取消'],
  ['HI','Chapter 10','actively at work','实际在岗；团体保障生效时的在职状态要求'],
  ['HI','Chapter 10','termination of cover','保障终止；符合保单列明的终止情形'],
  ['HI','Chapter 10','overseas treatment','海外治疗；紧急或计划性海外医疗的保障规则'],
  ['HI','Chapter 10','renewal provision','续保条款；约定续保权利、条件及保费调整'],
  ['HI','Chapter 10','misstatement of age or gender','年龄或性别误报；错误资料对保费或保障的影响'],
  ['HI','Chapter 10','grace period','宽限期；续保保费到期后仍可补缴的期间'],
  ['HI','Chapter 10','reinstatement','复效；满足条件后恢复已失效保单'],
  ['HI','Chapter 10','incontestability clause','不可争议条款；保单生效一定时间后限制保险人以特定理由争议'],
  ['HI','Chapter 10','change of occupation clause','职业变更条款；职业风险变化时调整保费或给付'],
  ['HI','Chapter 10','co-ordination of benefits clause','保障协调条款；有其他赔付来源时调整本保单赔款'],
  ['HI','Chapter 10','cancellation provision','取消条款；按规定通知后终止保单'],
  ['HI','Chapter 10','change of plan','计划变更；升级或降级保障的条款安排'],
  ['HI','Chapter 10','last payer status','最后付款人安排；其他来源先赔后再确定本保单责任'],
  ['HI','Chapter 10','nomination of beneficiaries','受益人指定；指定身故保险金接收人'],
  ['HI','Chapter 10','Policy Owners’ Protection Scheme (PPF)','保单持有人保障计划；保险公司破产时提供规定范围的保障'],
  ['HI','Chapter 10','cancellable policy','可取消保单；保险人可按条款在规定条件下不续保'],
  ['HI','Chapter 10','optionally renewable policy','选择续保保单；保险人可按条款决定是否续保'],
  ['HI','Chapter 10','conditionally renewable policy','有条件续保保单；满足合同列明条件时续保'],
  ['HI','Chapter 10','non-cancellable / guaranteed renewable policy','不可取消 / 保证续保保单；按条款保证续保但保费仍可能调整'],
  ['HI','Chapter 10','benefit provision','利益条款；说明保障项目、给付条件和金额计算'],
  ['HI','Chapter 10','notification of claim condition','索赔通知条件；要求及时通知保险人'],
  ['HI','Chapter 10','physical examination provision','身体检查条款；保险人可按条款要求被保险人接受检查'],
  ['HI','Chapter 10','mediation and arbitration','调解与仲裁；处理保险合同争议的途径'],
  ['HI','Chapter 10','endorsement','批单；附加或修改保单条款的书面文件'],

  ['HI','Chapter 11','morbidity rate','发病率；群体中疾病或失能发生的频率'],
  ['HI','Chapter 11','investment income','投资收入；保险人投资保费资金取得的收益'],
  ['HI','Chapter 11','operating expenses','营运费用；保险公司经营和管理产生的成本'],
  ['HI','Chapter 11','medical inflation','医疗通胀；医疗服务价格和索赔成本的上升'],
  ['HI','Chapter 11','scope of benefits covered','保障范围；保单包含的利益种类和范围'],
  ['HI','Chapter 11','insurer’s profit','保险人利润；保费中预期用于利润的部分'],
  ['HI','Chapter 11','modes of premium payment','保费缴纳频率；年缴、半年缴、季缴或月缴'],
  ['HI','Chapter 11','extent of underwriting','核保程度；投保时收集和评估资料的深度'],
  ['HI','Chapter 11','premium rating factors','保费厘定因素；年龄、性别、健康、职业、理赔经验等'],
  ['HI','Chapter 11','persistency','持续率；保单持续有效的程度'],
  ['HI','Chapter 11','claims-based pricing','按理赔经验定价；将历史理赔表现用于估算保费'],
  ['HI','Chapter 11','group participation level','团体参加率；参与计划的合资格成员比例'],

  ['HI','Chapter 12','underwriting','核保；保险人评估风险并决定是否承保及承保条件'],
  ['HI','Chapter 12','medical factors','医疗因素；病史和当前身体状况等核保资料'],
  ['HI','Chapter 12','non-medical factors','非医疗因素；财务、职业、年龄、居住地等风险资料'],
  ['HI','Chapter 12','Full Medical Underwriting','完整医疗核保；按申请资料和健康检查评估风险'],
  ['HI','Chapter 12','Moratorium Underwriting','暂缓核保；先承保，索赔时再评估既往病症等情况'],
  ['HI','Chapter 12','Point-of-Claim Underwriting','索赔时核保；在提出索赔时审查相关承保条件'],
  ['HI','Chapter 12','Simplified Issue Offer (SIO)','简化核保要约；以较少健康问题决定是否承保'],
  ['HI','Chapter 12','Guaranteed Issue Offer (GIO)','保证承保要约；在计划规定条件下无需完整健康核保'],
  ['HI','Chapter 12','proposal form','投保申请书；投保人填写的风险和个人资料'],
  ['HI','Chapter 12','agent’s statement','代理人声明；代理人提交的投保相关说明'],
  ['HI','Chapter 12','Attending Physician’s Statement (APS)','主治医生报告；补充被保险人医疗情况的核保资料'],
  ['HI','Chapter 12','standard risk','标准风险；按标准费率和条件接受的风险'],
  ['HI','Chapter 12','sub-standard risk','次标准风险；需加费或附加条件承保的风险'],
  ['HI','Chapter 12','postponement','延期承保；等待更多资料或风险情况变化后再决定'],
  ['HI','Chapter 12','decline','拒保；保险人不接受该项申请'],
  ['HI','Chapter 12','letter of acceptance','承保接受函；列明接受申请的条款和条件'],

  ['HI','Chapter 13','Accident and Health (A&H) insurance','意外与健康保险'],
  ['HI','Chapter 13','MAS Notice 120','新加坡金融管理局关于意外与健康产品披露和咨询流程的通知'],
  ['HI','Chapter 13','disclosure requirement','披露要求；向客户提供重要产品和中介信息'],
  ['HI','Chapter 13','advisory process','咨询流程；了解客户需求并提供适当建议的步骤'],
  ['HI','Chapter 13','Know-Your-Client (KYC)','了解客户；收集个人、财务和保障需求资料'],
  ['HI','Chapter 13','needs analysis','需求分析；判断客户所需保障及其适配程度'],
  ['HI','Chapter 13','fact-find document','事实调查文件；记录客户情况、目标和需求'],
  ['HI','Chapter 13','replacement policy / switching','替换保单 / 转换；用新保单替代现有保单的过程和风险'],
  ['HI','Chapter 13','record keeping','记录保存；留存披露、建议、客户决定和相关文件'],
  ['HI','Chapter 13','benefit illustration','利益说明书；展示保单利益、费用和假设的说明文件'],

  ['HI','Chapter 14','needs selling','需求导向销售；围绕客户需求推荐保障'],
  ['HI','Chapter 14','product selling','产品导向销售；以销售产品本身为重点'],
  ['HI','Chapter 14','fact-finding','事实调查；通过提问收集客户情况和目标'],
  ['HI','Chapter 14','Fact-Find Document','事实调查文件；记录个人、家庭、财务和保障资料'],
  ['HI','Chapter 14','emergency fund','应急储备；应对收入中断或短期财务冲击的资金'],
  ['HI','Chapter 14','life cycle stage','人生阶段；不同阶段的收入、责任和保障需求变化'],
  ['HI','Chapter 14','disability income protection needs','失能收入保障需求；评估失能后收入和支出缺口'],
  ['HI','Chapter 14','medical and ancillary costs','医疗及附带费用；住院、治疗及相关开支'],
  ['HI','Chapter 14','hospital cash income needs','住院现金津贴需求；估算额外日常开销的补助需求'],
  ['HI','Chapter 14','critical illness protection needs','重大疾病保障需求；评估治疗、康复和收入中断风险'],
  ['HI','Chapter 14','long-term care needs','长期护理需求；评估日常照护和长期失能风险'],
  ['HI','Chapter 14','affordability','可负担性；客户能否持续承担保费'],
  ['HI','Chapter 14','over-insurance','过度投保；保障明显超过实际需求或负担能力'],
  ['HI','Chapter 14','systematic recommendation process','系统化建议流程；解释需求、产品、利益、限制和理由'],
  ['HI','Chapter 14','policy review','保单检视；因生活、家庭或保障变化重新评估保单'],
  ['HI','Chapter 14','quantifying protection needs','量化保障需求；用收入、支出和已有保障估算缺口'],

  ['HI','Chapter 15','Individual Health Insurance case study','个人健康保险案例；应用事实调查和产品推荐原则'],
  ['HI','Chapter 15','Group Health Insurance case study','团体健康保险案例；评估团体需求、资格和计划选择'],
  ['HI','Chapter 15','representative recommendation','保险代表建议；基于客户需求提出并记录的方案'],
  ['HI','Chapter 15','sales quotation','销售报价；列出团体保险方案、保费和保障的文件'],
  ['HI','Chapter 15','group stability','团体稳定性；评估成员构成和参与情况对团体风险的影响'],
  ['HI','Chapter 1','Improved Accessibility','提高医疗服务可及性'],
  ['HI','Chapter 1','Improved Quality','提高医疗服务质量'],
  ['HI','Chapter 1','Enhanced Affordability','增强医疗服务可负担性'],
  ['HI','Chapter 4','death benefit (disability income policy)','失能收入保单可能附带的身故给付'],
  ['HI','Chapter 5','financial assistance with adaptation benefit','居家环境改造财务援助利益'],
  ['HI','Chapter 5','extended care benefit','延伸护理利益'],
  ['HI','Chapter 5','rehabilitation benefit (LTC)','长期护理康复利益'],
  ['HI','Chapter 9','tax-based subvention and subsidies','税收支持与政府补贴；医疗融资体系的一部分'],
  ['HI','Chapter 9','risk-pooling via insurance','通过保险分摊风险；医疗融资体系的一部分'],
  ['HI','Chapter 9','healthcare savings','医疗储蓄；通过 MediSave 等安排预留医疗资金'],
  ['HI','Chapter 9','safety net','医疗安全网；为有经济困难者提供额外支持'],
  ['HI','Chapter 11','pandemic impact on health insurance pricing','疫情对健康保险定价、医疗服务和理赔的影响'],
  ['HI','Chapter 12','medical expense insurance underwriting factors','医疗费用保险的病史和当前身体状况等核保因素'],
  ['HI','Chapter 12','disability income underwriting factors','失能收入保险的收入稳定性、职业和给付额等核保因素'],
  ['HI','Chapter 12','long-term care underwriting factors','长期护理保险的认知状况和失能风险等核保因素'],
  ['HI','Chapter 12','critical illness underwriting factors','重大疾病保险的吸烟习惯、家族病史等核保因素'],
  ['HI','Chapter 12','managed healthcare underwriting factors','管理式医疗保险的年龄、性别和团体风险等核保因素'],
  ['HI','Chapter 13','individual advisory process','个人客户咨询流程；围绕个人需求收集、分析并说明建议'],
  ['HI','Chapter 13','group advisory process','团体客户咨询流程；评估团体成员构成、保障和财务情况'],
  ['HI','Chapter 13','direct insurer disclosure','直接保险人销售时的披露要求'],
  ['HI','Chapter 14','financial needs analysis','财务需求分析；比较客户资源、责任和保障缺口'],
  ['HI','Chapter 15','Group Insurance Fact-Finding Form (GIFF)','团体保险事实调查表；用于收集团体计划信息']
];
const sampleQuestions = [
  {exam:'HI',chapter:'Chapter 1',question:'总结页提到的 “3 Beyonds” 包括哪些方向？',options:['医疗到健康、医院到社区、数量到价值','医院到诊所、保险到储蓄、个人到家庭','住院到门诊、社区到医院、价值到数量','健康到医疗、社区到医院、效率到成本'],answer:0,explanation:'记忆为 Beyond Healthcare to Health、Beyond Hospital to Community、Beyond Quality to Value。'},
  {exam:'HI',chapter:'Chapter 2',question:'医疗费用保险通常以哪种方式提供保障？',options:['按保单约定支付固定现金，与实际费用无关','按符合条件的实际费用，在保单限额内报销','只报销政府补贴后的费用','只在达到终身限额后报销'],answer:1,explanation:'医疗费用保险主要按符合条件的实际医疗费用报销，并受条款和限额约束。'},
  {exam:'HI',chapter:'Chapter 2',question:'哪项限额描述一个保单年度内的最高赔付金额？',options:['Event limit','Lifetime limit','Annual limit','Waiting period'],answer:2,explanation:'Annual limit 按保单年度计算；lifetime limit 是累计期间；event limit 针对单次事件。'}
];

function freshState(){const unique=new Map();seedTerms.forEach(t=>{if(!Array.isArray(t)||t.length<4)return;unique.set(`${t[0]}|${t[1]}|${String(t[2]).toLowerCase()}`,t)});return {terms:[...unique.values()].map((t,i)=>({id:'seed-'+i,exam:t[0],chapter:t[1],en:t[2],zh:t[3],builtIn:true})),mastery:{},checkins:[],maps:[],questions:[],history:[],dailySession:null,settings:{studyExam:'HI',studyChapter:'Chapter 1',limit:10,mapExam:'HI',mapChapter:'Chapter 1'}}}
const chapter4Backfill=[{"question":"Mr. Sim has requested for a Disability Income Policy with a short benefit period. Hence insurer will:","yourAnswer":"C. Reduce the payouts.","correctAnswer":"A. Charge a lower premium.","isCorrect":false,"explanation":"给付期间较短，保险公司承担给付责任的时间较短，预期赔付成本通常较低，因此保费通常较低。题目没有说每月给付金额会减少。"},{"question":"Which of the following characteristics of Disability Income Insurance is/are True?.","yourAnswer":"B. Choice of deferred period.","correctAnswer":"B. Choice of deferred period.","isCorrect":true,"explanation":""},{"question":"In underwriting a Disability Inc ome Insurance policy, which of the following factor is not a under writing decision?.","yourAnswer":"A. B enefit amount","correctAnswer":"B. Occupation","isCorrect":false,"explanation":"题库答案键有疑点。失能收入险核保通常会看职业风险，也会核对申请给付金额是否与收入相称；两者都可能影响承保决定。建议回看原题或官方答案，不要把“职业不属于核保因素”直接背成规则。"},{"question":"Which one of the following statements about Disability Income Insurance is FALSE?","yourAnswer":"C. Its main purpose is to provide death coverage to the insured person.","correctAnswer":"C. Its main purpose is to provide death coverage to the insured person.","isCorrect":true,"explanation":""},{"question":"Andrew , an engineer became disabled and unable to go to work. Compute his total Disability Income Benefit. Given the following details: Escalation Benefit : 3% Monthly Income : $5,000 Monthly Expense : $3,000 No of years : 30 years","yourAnswer":"B. $1,712,714","correctAnswer":"C. $2,140,893","isCorrect":false,"explanation":"按题目适用的收入替代比例 75% 计算，起始月给付为 $5,000×75%=$3,750，年给付为 $45,000。按每年 3% 增长 30 年：$45,000×[(1.03³⁰−1)÷0.03]≈$2,140,893。你选的金额大约是以每月 $3,000 起算，把题目中的月开支误当成给付基数。"},{"question":"David has a monthly income of $6,000 and has bought a Disability Income policy at 75% of his monthly income with a 3% escalation benefit. He is disabled and made a claim successfully on 1-1-2000. What is the amount that he will receive on the 1-3-2001?.","yourAnswer":"C. $4,635","correctAnswer":"C. $4,635","isCorrect":true,"explanation":""},{"question":"Which one of the following is NOT a factor for underwriting consideration by an insurer of Disability Income Insurance?","yourAnswer":"B. Insured’s occupation.","correctAnswer":"D. Limitation of disability benefit.","isCorrect":false,"explanation":"职业会影响失能风险评估和费率。给付限制是保单条款安排，不是被保险人的个人风险因素，所以 D 更符合题意。"},{"question":"Mr Tan, who is an accountant, used to earn $4,000 per month before he was disabled. After partial recovery from his disability, he found a suitable job as a clerk, which pays him $1,500 per month. What would Mr Tan’s disability income benefit be?.","yourAnswer":"C. $1,875 per month","correctAnswer":"C. $1,875 per month","isCorrect":true,"explanation":""},{"question":"Mary subsequently on 1/2/2010 found a job as a tutor which pays her $2000 a month. Calculate partial disability benefit payable on 1/2/2010.","yourAnswer":"C. $4,635","correctAnswer":"C. $4,635","isCorrect":true,"explanation":""},{"question":"Daniel, an engineer , who used to earn S$6,000 a month suffered spinal injuries in a workplace accident. Subsequently, he found a replacement job working as an office clerk earning S$1,500 per month. Daniel is covered under a D isability Income Insurance that replaces 75% of his lost income in the event of total disability. Calculate the partial disability benefit that Daniel will receive.","yourAnswer":"B. S$3,375","correctAnswer":"B. S$3,375","isCorrect":true,"explanation":""},{"question":"Which of the following is most stringent in the definition of Total Disability under Disability Income Insurance?","yourAnswer":"B. Any Occupation","correctAnswer":"B. Any Occupation","isCorrect":true,"explanation":""},{"question":"Limitation of disability benefit clause means that the:","yourAnswer":"D. premiums will be waived during the disability benefit payout period","correctAnswer":"A. insured will not profit from the policy","isCorrect":false,"explanation":"限制给付条款旨在避免被保险人领取的失能保险金超过原有收入或实际损失，防止因失能而获利。失能期间免缴保费是另一类保单利益，不是此条款的含义。"},{"question":"An insured is covered under a Deferred Disability Income policy. 3 years later, he decides to change to a more risky occupation and informs the insurance company. The underwriter is likely to:","yourAnswer":"B. Reduce the monthly benefit payments without increasing the premiums.","correctAnswer":"B. Reduce the monthly benefit payments without increasing the premiums.","isCorrect":true,"explanation":""},{"question":"When will the escalation benefit kicked in and how much will she get?.","yourAnswer":"D. 1/1/2010 for $6180","correctAnswer":"D. 1/1/2010 for $6180","isCorrect":true,"explanation":""},{"question":"What is true of the difference between “Rehabilitation Benefit” and Rehabilitation Expense Benefit?.","yourAnswer":"D. Rehabilitation Expense Benefit is reimbursements that includes workplace modifications.","correctAnswer":"D. Rehabilitation Expense Benefit is reimbursements that includes workplace modifications.","isCorrect":true,"explanation":""},{"question":"The deferred period for Disability Income is an important factor to the underwriter in that it:","yourAnswer":"A. assesses any moral hazard involved.","correctAnswer":"A. assesses any moral hazard involved.","isCorrect":true,"explanation":""},{"question":"Rehabilitation Expense Benefit under Disability Income Policy does not refer to payment for:","yourAnswer":"D. Partial Disability Benefit","correctAnswer":"D. Partial Disability Benefit","isCorrect":true,"explanation":""},{"question":"“The insured’s inability to perform any gainful occupation or a similar occupation for which he is reasonably suited by reason of education, training or experience” refers to:","yourAnswer":"D. Modified Own Occupation","correctAnswer":"D. Modified Own Occupation","isCorrect":true,"explanation":""},{"question":"Physical examination provision is included in Disability Income Polices to enable insurer to;","yourAnswer":"A. have the insured examined by the insurer’s doctor at the insured’s expense.","correctAnswer":"C. have the insured examined by the insurer’s doctor at the insurer’s expense.","isCorrect":false,"explanation":"保险公司可以安排医生检查，以评估或核实被保险人的失能状况。按题库所述条款，检查费用由保险公司承担（at the insurer’s expense），不是被保险人承担。"},{"question":"The following data is to be used for this question and Qn. 14,15 and 16 Mary, a lecturer bought a DI Policy, became disabled on 30/6/08. Her details as follows: Salary : $8000 per month ; Her expenses: $3000 per month; Annual Escalation Benefit : 3% ; 6 Month Deferred Period chosen When will she received the first payment from the insurer and for how much?.","yourAnswer":"B. 1/1/2009 for $6000","correctAnswer":"B. 1/1/2009 for $6000","isCorrect":true,"explanation":""},{"question":"In the event of a claim under Disability Income Insurance, Limitation of Benefit Clause will not affect which type of payment?.","yourAnswer":"D. TPD benefits under Life Insurance Policies.","correctAnswer":"D. TPD benefits under Life Insurance Policies.","isCorrect":true,"explanation":""},{"question":"Gary is a general medical practitioner (family practice) who owns a private clinic in Woodlands. As a result of serious injuries sustained in a motor accident, he suffers “Total Disability” as defined in his Disability Income (DI) Insurance policy, and he cannot go to his clinic to examine, diagnose, and treat patients. The term “Total Disability” as specified in his DI Insurance policy will MOST LIKELY take the form of _____________ disability.","yourAnswer":"A. severe","correctAnswer":"C. own occupation","isCorrect":false,"explanation":"题目强调 Gary 因伤无法履行医生这一具体职业的工作职责，对应 own occupation（原职业失能）定义。severe 只是“严重的”一般描述，不是此处的失能定义类别。"},{"question":"Under a typical Disability Income Insurance policy, where Total Disability is defined as “the insured’s inability to perform any gainful occupation or a similar occupation for which the insured is reasonably suited by reason of education, training or experience” , this refers to __________ disability.","yourAnswer":"D. modified own occupation","correctAnswer":"D. modified own occupation","isCorrect":true,"explanation":""}];
function mergeWithSeedTerms(incoming){const base=freshState(),terms=Array.isArray(incoming.terms)?[...incoming.terms]:[],history=Array.isArray(incoming.history)?[...incoming.history]:[];for(const term of terms){if(term.exam==="HI"&&term.chapter==="Chapter 10"&&term.builtIn&&COMMON_VOCABULARY_TERMS.has(String(term.en).toLowerCase()))term.chapter=COMMON_VOCABULARY}for(const seed of base.terms){const index=terms.findIndex(t=>t.exam===seed.exam&&t.chapter===seed.chapter&&String(t.en).toLowerCase()===seed.en.toLowerCase());if(index<0)terms.push(seed);else if(terms[index].builtIn)terms[index]={...terms[index],zh:seed.zh}}const priorAttempt=history.find(r=>r.exam==="HI"&&(r.set==="Chapter 4"||r.chapter==="Chapter 4")&&Number(r.total)===23&&Number(r.score)===16&&!Array.isArray(r.questions));if(priorAttempt)priorAttempt.questions=chapter4Backfill;return {...base,...incoming,terms,history,settings:{...base.settings,...(incoming.settings||{})}}}
function loadState(){try{const raw=localStorage.getItem(KEY);if(!raw)return freshState();return mergeWithSeedTerms(JSON.parse(raw))}catch{return freshState()}}
let state=loadState(), toastTimer=null, activeQuiz=null, activeExam=null, selectedNodeId=null;
const $=id=>document.getElementById(id);
function save(syncToCloud=true,touch=true){if(touch)state.updatedAt=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(state));renderGlobal();if(syncToCloud)window.CloudSync?.scheduleSave()}
function todayKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function chapterOptions(exam,selected,includeMaps=false){let chapters=[...state.terms.filter(t=>t.exam===exam).map(t=>t.chapter)];if(includeMaps)chapters.push(...state.maps.filter(m=>m.exam===exam).map(m=>m.chapter));chapters=[...new Set(chapters)];if(!chapters.length)chapters=['Chapter 1'];chapters.sort((a,b)=>{const rank=v=>v===COMMON_VOCABULARY?1000:(v===INSURANCE_TERMS?1001:(v.match(/^Chapter (\d+)$/)?Number(v.match(/^Chapter (\d+)$/)[1]):2000));return rank(a)-rank(b)||a.localeCompare(b)});if(!chapters.includes(selected))selected=chapters[0];return {chapters,selected}}
function fillChapterSelect(id,exam,selected){const el=$(id);if(!el)return;const data=chapterOptions(exam,selected,id==='map-chapter');el.innerHTML=data.chapters.map(c=>`<option${c===data.selected?' selected':''}>${esc(c)}</option>`).join('');return data.selected}
function init(){
  $('today-label').textContent=new Intl.DateTimeFormat('zh-CN',{weekday:'long',month:'long',day:'numeric'}).format(new Date());
  document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
  $('study-exam').value=state.settings.studyExam;$('study-exam').addEventListener('change',()=>{state.settings.studyExam=$('study-exam').value;state.settings.studyChapter=fillChapterSelect('study-chapter',$('study-exam').value);save();renderStudy(true)});
  fillChapterSelect('study-chapter',state.settings.studyExam,state.settings.studyChapter);$('study-chapter').addEventListener('change',()=>{state.settings.studyChapter=$('study-chapter').value;save();renderStudy(true)});
  $('daily-limit').value=String(state.settings.limit||10);$('daily-limit').addEventListener('change',()=>{state.settings.limit=$('daily-limit').value==='all'?'all':Number($('daily-limit').value);state.dailySession=null;save();renderStudy(true)});
  $('manage-terms').onclick=()=>openTerm();$('add-term-shortcut').onclick=()=>openTerm();$('next-question').onclick=nextDailyQuestion;
  $('map-exam').value=state.settings.mapExam;fillChapterSelect('map-chapter',state.settings.mapExam,state.settings.mapChapter);
  $('map-exam').onchange=()=>{state.settings.mapExam=$('map-exam').value;state.settings.mapChapter=fillChapterSelect('map-chapter',$('map-exam').value);save();renderMap()};
  $('map-chapter').onchange=()=>{state.settings.mapChapter=$('map-chapter').value;save();renderMap()};
  $('new-map').onclick=()=>{$('map-dialog').showModal()};$('create-map').onclick=createMap;$('rename-map').onclick=()=>{if(!currentMap())return toast('先新建这个章节的导图');selectedNodeId=currentMap().rootId;selectNode(selectedNodeId)};
  $('add-child').onclick=addChild;$('save-node').onclick=saveSelectedNode;$('delete-node').onclick=deleteSelectedNode;$('export-map').onclick=exportMap;
  $('start-exam').onclick=startExam;$('exam-prev').onclick=()=>moveExam(-1);$('exam-next').onclick=()=>moveExam(1);$('submit-exam').onclick=submitExam;$('view-exam-answer').onclick=()=>{if(!activeExam||activeExam.answers[activeExam.index]===null)return;activeExam.revealed[activeExam.index]=!activeExam.revealed[activeExam.index];showExamQuestion()};$('return-exam-setup').onclick=returnToExamSetup;$('open-import').onclick=()=>showPage('data');
  $('download-backup').onclick=downloadBackup;$('backup-file').onchange=e=>importBackup(e.target.files[0]);$('question-file').onchange=e=>importQuestionFile(e.target.files[0]);$('download-template').onclick=downloadQuestionTemplate;$('clear-data').onclick=clearData;
  $('term-form').addEventListener('submit',saveTerm);document.querySelectorAll('.close-modal').forEach(b=>b.onclick=e=>{e.preventDefault();b.closest('dialog').close()});
  $('term-table').addEventListener('click',handleTermTable);$('exam-mode').onchange=renderExamSetup;$('exam-module').onchange=renderExamSetup;$('exam-set').onchange=renderExamSetup;$('exam-chapter').onchange=renderExamSetup;$('exam-count').onchange=renderExamSetup;
  initTextbook();
  renderGlobal();renderStudy(true);renderMap();renderExamSetup();renderExamHistory();
}
function showPage(page){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${page}`));document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));const titles={study:'每日背词',mindmap:'思维导图',exam:'题库',textbook:'教材',data:'备份与导入'};$('page-title').textContent=titles[page]||'学习助手';if(page==='exam'){renderExamSetup();renderExamHistory()}}
let textbookData=[],textbookLanguage='zh';
async function initTextbook(){const select=$('textbook-chapter');if(!select)return;try{const response=await fetch('./materials/hi-textbook.json?v=textbook-layout-4');if(!response.ok)throw new Error('教材文件暂时无法读取');textbookData=await response.json();try{const translated=await fetch('./materials/hi-textbook-translations.json?v=translations-1');if(translated.ok){const rows=await translated.json(),byChapter=new Map(rows.map(row=>[row.chapter,row.chinese]));textbookData.forEach(item=>{if(byChapter.has(item.chapter))item.chinese=byChapter.get(item.chapter)})}}catch{}select.innerHTML=textbookData.map((c,i)=>'<option value="'+i+'">'+esc(c.chapter)+'｜'+esc(c.titleZh)+'</option>').join('');select.onchange=renderTextbook;document.querySelectorAll('[data-book-language]').forEach(button=>button.onclick=()=>{textbookLanguage=button.dataset.bookLanguage;document.querySelectorAll('[data-book-language]').forEach(b=>{b.classList.toggle('primary',b===button);b.classList.toggle('quiet',b!==button)});renderTextbook()});renderTextbook()}catch(error){$('textbook-content').textContent='教材载入失败：'+error.message}}
function renderTextbook(){const item=textbookData[Number($('textbook-chapter').value)||0];if(!item)return;const english=textbookLanguage==='en';$('textbook-meta').textContent=`${item.chapter} · ${english?'Official English summary':'中文译文'} · ${english?item.title:item.titleZh}`;$('textbook-content').classList.toggle('english-book',english);$('textbook-content').classList.toggle('chinese-book',!english);$('textbook-content').innerHTML=english?renderEnglishBook(item):renderChineseBook(item)}
function renderEnglishBook(item){const pages=item.englishPages||[];if(!pages.length)return '<p class="book-empty">此章节的英文版排版数据暂不可用。</p>';return `<div class="textbook-pages">${pages.map(page=>`<section class="pdf-like-page"><div class="pdf-page-heading"><strong>${esc(item.chapter)} · ${esc(item.title)}</strong><span>教材页 ${Number(page.page)||''}</span></div><div class="pdf-page-body">${(page.tables||[]).map(table=>{if(!table.length)return '';const header=table[0]||[];const rows=table.slice(1);return `<table class="pdf-summary-table"><colgroup><col><col></colgroup><thead><tr>${header.map(cell=>`<th>${formatCell(cell)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${formatCell(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`}).join('')}${page.text?`<pre class="pdf-fallback-text">${esc(page.text)}</pre>`:''}</div></section>`).join('')}</div>`}
function formatCell(value){return esc(value||'').replace(/\r?\n/g,'<br>')}
function renderChineseBook(item){if(!item.chinese)return '<div class="book-empty"><strong>本章中文译文暂未整理。</strong><p></p></div>';const lines=item.chinese.split(/\r?\n/),out=[];let i=0;const inline=s=>esc(s).replace(/&lt;br\s*\/?&gt;/gi,'<br>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');while(i<lines.length){const line=lines[i].trim();if(!line){i++;continue}if(line.startsWith('|')){const block=[];while(i<lines.length&&lines[i].trim().startsWith('|'))block.push(lines[i++].trim());const rows=block.map(r=>r.replace(/^\|/,'').replace(/\|$/,'').split('|').map(c=>c.trim()));const useful=rows.filter(r=>!r.every(c=>/^:?-{3,}:?$/.test(c)));if(useful.length){const header=useful[0],body=useful.slice(1);out.push(`<div class="translation-table-wrap"><table class="translation-table"><thead><tr>${header.map(c=>`<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(row=>`<tr>${row.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)}continue}if(line.startsWith('### ')){out.push(`<h3>${inline(line.slice(4))}</h3>`);i++;continue}if(line.startsWith('## ')){out.push(`<h2>${inline(line.slice(3))}</h2>`);i++;continue}if(line.startsWith('> ')){out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`);i++;continue}if(line.startsWith('- ')){const items=[];while(i<lines.length&&lines[i].trim().startsWith('- '))items.push(`<li>${inline(lines[i++].trim().slice(2))}</li>`);out.push(`<ul>${items.join('')}</ul>`);continue}if(/^\d+\.\s/.test(line)){const items=[];while(i<lines.length&&/^\s*\d+\.\s/.test(lines[i]))items.push(`<li>${inline(lines[i++].trim().replace(/^\d+\.\s/,''))}</li>`);out.push(`<ol>${items.join('')}</ol>`);continue}const para=[line];i++;while(i<lines.length&&lines[i].trim()&&!lines[i].trim().startsWith('|')&&!/^#{2,3}\s/.test(lines[i].trim())&&!lines[i].trim().startsWith('> ')&&!lines[i].trim().startsWith('- ')&&!/^\d+\.\s/.test(lines[i].trim()))para.push(lines[i++].trim());out.push(`<p>${inline(para.join(' '))}</p>`)}return `<div class="translation-content">${out.join('')}</div>`}
function renderGlobal(){const checked=new Set(state.checkins);const today=todayKey();let streak=0;let d=new Date();while(checked.has(todayKey(d))){streak++;d.setDate(d.getDate()-1)}$('streak-count').textContent=`${streak} 天`;const days=['日','一','二','三','四','五','六'];const now=new Date(),start=new Date(now);start.setDate(now.getDate()-((now.getDay()+6)%7));$('week-grid').innerHTML=Array.from({length:7},(_,i)=>{const dt=new Date(start);dt.setDate(start.getDate()+i);const key=todayKey(dt);return `<div class="week-day">${days[dt.getDay()]}<div class="week-dot${checked.has(key)?' done':''}${key===today?' today':''}">${checked.has(key)?'✓':dt.getDate()}</div></div>`}).join('');const allMastered=Object.values(state.mastery).filter(v=>(v.correct||0)>=2).length;$('mastered-count').textContent=allMastered;$('total-terms').textContent=state.terms.length;renderExamSetup()}
function termsForStudy(){return state.terms.filter(t=>t.exam===state.settings.studyExam&&t.chapter===state.settings.studyChapter)}
function makeSession(terms){const shuffled=[...terms].sort(()=>Math.random()-.5);const limit=state.settings.limit||10,count=limit==='all'?shuffled.length:Math.min(Number(limit),shuffled.length);return {date:todayKey(),exam:state.settings.studyExam,chapter:state.settings.studyChapter,ids:shuffled.slice(0,count).map(t=>t.id),index:0,answers:[],finished:false}}
function renderStudy(reset=false,persist=true){if(reset)state.dailySession=null;const terms=termsForStudy();const examTerms=state.terms.filter(t=>t.exam===state.settings.studyExam);const chapterCount=new Set(examTerms.map(t=>t.chapter)).size;$('term-bank-summary').textContent=`${state.settings.studyExam} 词库：${chapterCount} 章 · ${examTerms.length} 个术语`;$('quiz-chapter-label').textContent=`${state.settings.studyExam} · ${state.settings.studyChapter}`;fillChapterSelect('study-chapter',state.settings.studyExam,state.settings.studyChapter);if(!terms.length){$('quiz-term').textContent='本章还没有术语';$('answer-list').innerHTML='';$('quiz-feedback').textContent='可添加术语，之后就能开始每日选择题。';$('quiz-progress').textContent='0 题';$('next-question').disabled=true;renderTermTable();return}
  if(!state.dailySession||state.dailySession.date!==todayKey()||state.dailySession.exam!==state.settings.studyExam||state.dailySession.chapter!==state.settings.studyChapter)state.dailySession=makeSession(terms);
  activeQuiz=state.dailySession;const completed=activeQuiz.finished;const q=terms.find(t=>t.id===activeQuiz.ids[activeQuiz.index]);const total=activeQuiz.ids.length;$('daily-ring').textContent=completed?'100%':`${Math.round(activeQuiz.index/Math.max(1,total)*100)}%`;
  if(completed){$('quiz-term').textContent='今天的学习完成了';$('answer-list').innerHTML='';$('quiz-feedback').textContent='已打卡。明天再来复习，也可以在章节或题量选择中切换学习内容。';$('quiz-feedback').className='quiz-feedback good';$('quiz-progress').textContent=`完成 ${total} / ${total} 题`;$('next-question').disabled=true;$('next-question').textContent='今日已完成';}
  else if(!q){finishDaily();return}else{const idx=activeQuiz.index;$('quiz-progress').textContent=`第 ${idx+1} / ${total} 题`;$('quiz-term').textContent=q.en;$('quiz-feedback').textContent='';$('quiz-feedback').className='quiz-feedback';$('next-question').disabled=true;$('next-question').innerHTML='下一题 <span>→</span>';const options=makeTermOptions(q,terms);$('answer-list').innerHTML='';options.forEach(o=>{const b=document.createElement('button');b.className='answer-option';b.textContent=o.text;b.onclick=()=>answerDaily(o,b,q,options);$('answer-list').appendChild(b)})}
  renderTermTable();if(persist)save();
}
function makeTermOptions(q,terms){const pool=state.terms.filter(t=>t.id!==q.id);const wrong=pool.sort(()=>Math.random()-.5).slice(0,3).map(t=>({id:t.id,text:t.zh,correct:false}));return [...wrong,{id:q.id,text:q.zh,correct:true}].sort(()=>Math.random()-.5)}
function answerDaily(o,button,q,options){if(!activeQuiz||activeQuiz.answers[activeQuiz.index])return;document.querySelectorAll('#answer-list .answer-option').forEach(b=>b.disabled=true);const correct=options.find(x=>x.correct);document.querySelectorAll('#answer-list .answer-option').forEach(b=>{if(b.textContent===correct.text)b.classList.add('correct')});if(!o.correct)button.classList.add('wrong');$('quiz-feedback').textContent=o.correct?'答对了！':`正确答案：${q.zh}`;$('quiz-feedback').className=`quiz-feedback ${o.correct?'good':'bad'}`;activeQuiz.answers[activeQuiz.index]={id:q.id,correct:o.correct};const m=state.mastery[q.id]||{correct:0,seen:0};m.seen++;if(o.correct)m.correct++;state.mastery[q.id]=m;$('next-question').disabled=false;if(activeQuiz.index===activeQuiz.ids.length-1)$('next-question').innerHTML='完成今日学习 <span>✓</span>';save()}
function nextDailyQuestion(){if(!activeQuiz)return;if(activeQuiz.index<activeQuiz.ids.length-1){activeQuiz.index++;save();renderStudy()}else finishDaily()}
function finishDaily(){if(!state.checkins.includes(todayKey()))state.checkins.push(todayKey());activeQuiz.finished=true;save();renderStudy()}
function renderTermTable(){const title=$("term-list-title");if(title)title.textContent=state.settings.studyChapter===COMMON_VOCABULARY?"常用词汇":"本章术语";const list=termsForStudy();$('term-table').innerHTML=list.map(t=>{const m=state.mastery[t.id]||{correct:0};const mastered=m.correct>=2;return `<tr><td>${esc(t.en)}</td><td>${esc(t.zh)}</td><td><span class="status-chip${mastered?' mastered':''}">${mastered?'已掌握':'待复习'}</span></td><td><button class="table-action" data-edit="${esc(t.id)}" title="编辑">✎</button>${t.builtIn?'':`<button class="table-action" data-delete="${esc(t.id)}" title="删除">×</button>`}</td></tr>`}).join('')||'<tr><td colspan="4">本章还没有术语</td></tr>'}
function openTerm(term=null){$('term-dialog-title').textContent=term?'编辑术语':'添加术语';$('term-id').value=term?.id||'';$('term-exam').value=term?.exam||state.settings.studyExam;$('term-chapter').value=term?.chapter||state.settings.studyChapter;$('term-en').value=term?.en||'';$('term-zh').value=term?.zh||'';$('term-dialog').showModal()}
function saveTerm(e){e.preventDefault();const id=$('term-id').value;const term={id:id||`term-${Date.now()}`,exam:$('term-exam').value,chapter:$('term-chapter').value.trim(),en:$('term-en').value.trim(),zh:$('term-zh').value.trim(),builtIn:false,updated:new Date().toISOString()};if(!term.chapter||!term.en||!term.zh)return toast('请填写完整');const i=state.terms.findIndex(t=>t.id===id);if(i>=0)state.terms[i]={...state.terms[i],...term};else state.terms.push(term);if(term.exam===state.settings.studyExam){state.settings.studyChapter=term.chapter;fillChapterSelect('study-chapter',term.exam,term.chapter)}$('term-dialog').close();save();renderStudy(true);toast(i>=0?'术语已更新':'术语已添加')}
function handleTermTable(e){const edit=e.target.closest('[data-edit]');const del=e.target.closest('[data-delete]');if(edit){const t=state.terms.find(x=>x.id===edit.dataset.edit);if(t)openTerm(t)}if(del&&confirm('删除这个自建术语？')){state.terms=state.terms.filter(t=>t.id!==del.dataset.delete);delete state.mastery[del.dataset.delete];save();renderStudy(true)}}

function currentMap(){return state.maps.find(m=>m.exam===state.settings.mapExam&&m.chapter===state.settings.mapChapter)}
function createMap(e){e.preventDefault();const exam=$('new-map-exam').value,chapter=$('new-map-chapter').value.trim(),title=$('new-map-title').value.trim();if(!chapter||!title)return;let m=state.maps.find(x=>x.exam===exam&&x.chapter===chapter);if(m){if(!confirm('这个章节已有导图，要打开并继续编辑吗？'))return}else{const root={id:`node-${Date.now()}`,text:title,children:[]};m={id:`map-${Date.now()}`,exam,chapter,rootId:root.id,nodes:[root],updated:new Date().toISOString()};state.maps.push(m)}state.settings.mapExam=exam;state.settings.mapChapter=chapter;$('map-exam').value=exam;fillChapterSelect('map-chapter',exam,chapter);$('map-dialog').close();save();renderMap();toast('导图已打开')}
function renderMap(){const svg=$('mindmap-svg'),m=currentMap();svg.innerHTML='';$('map-empty').style.display=m?'none':'block';if(!m){$('selected-node-title').textContent='中心主题';$('node-text').value='';$('node-text').disabled=true;return}$('node-text').disabled=false;if(!m.nodes.some(n=>n.id===selectedNodeId))selectedNodeId=m.rootId;const nodes=new Map(m.nodes.map(n=>[n.id,n]));const root=nodes.get(m.rootId);if(!root)return;
  const coords=new Map([[root.id,{x:480,y:260,angle:0,depth:0}]]);const children=(id)=>m.nodes.filter(n=>n.parentId===id);const rootKids=children(root.id);rootKids.forEach((n,i)=>{const a=-Math.PI/2+i*(Math.PI*2/Math.max(rootKids.length,1));placeBranch(n,a,1)});
  function placeBranch(n,a,depth){const parent=nodes.get(n.parentId),p=coords.get(parent.id),radius=depth===1?190:135;const x=p.x+Math.cos(a)*radius,y=p.y+Math.sin(a)*radius;coords.set(n.id,{x,y,angle:a,depth});const kids=children(n.id);kids.forEach((k,i)=>{const spread=Math.min(.75,Math.PI/(kids.length+1));const aa=a+(i-(kids.length-1)/2)*spread;placeBranch(k,aa,depth+1)})}
  const ns='http://www.w3.org/2000/svg';const lineLayer=document.createElementNS(ns,'g');m.nodes.filter(n=>n.parentId).forEach(n=>{const p=coords.get(n.parentId),c=coords.get(n.id);if(!p||!c)return;const line=document.createElementNS(ns,'path');line.setAttribute('d',`M ${p.x} ${p.y} C ${(p.x+c.x)/2} ${p.y}, ${(p.x+c.x)/2} ${c.y}, ${c.x} ${c.y}`);line.setAttribute('fill','none');line.setAttribute('stroke','#acc9ba');line.setAttribute('stroke-width','2');lineLayer.appendChild(line)});svg.appendChild(lineLayer);
  m.nodes.forEach(n=>{const p=coords.get(n.id);if(!p)return;const g=document.createElementNS(ns,'g');g.classList.add('mind-node');if(n.id===m.rootId)g.classList.add('root');if(n.id===selectedNodeId)g.classList.add('selected');g.setAttribute('transform',`translate(${p.x},${p.y})`);const width=Math.max(n.id===m.rootId?145:110,Math.min(210,Math.max(7,n.text.length)*7.2+24));const rect=document.createElementNS(ns,'rect');rect.setAttribute('x',-width/2);rect.setAttribute('y',-21);rect.setAttribute('width',width);rect.setAttribute('height',42);rect.setAttribute('rx','11');rect.setAttribute('fill',n.id===m.rootId?'#216455':'#fff');rect.setAttribute('stroke',n.id===m.rootId?'#216455':'#91b6a4');const text=document.createElementNS(ns,'text');text.setAttribute('text-anchor','middle');text.setAttribute('dominant-baseline','central');text.setAttribute('font-size','12');text.setAttribute('font-family','sans-serif');text.setAttribute('fill',n.id===m.rootId?'#fff':'#28483e');if(n.id===m.rootId)text.setAttribute('font-weight','700');text.textContent=n.text.length>25?n.text.slice(0,24)+'…':n.text;g.append(rect,text);g.onclick=()=>selectNode(n.id);svg.appendChild(g)});selectNode(selectedNodeId,false)}
function selectNode(id,rerender=true){const m=currentMap();if(!m)return;const n=m.nodes.find(x=>x.id===id);if(!n)return;selectedNodeId=id;$('selected-node-title').textContent=id===m.rootId?'中心主题':'编辑分支';$('node-text').value=n.text;if(rerender)renderMap()}
function saveSelectedNode(){const m=currentMap(),n=m?.nodes.find(x=>x.id===selectedNodeId);if(!n)return toast('先新建导图');const v=$('node-text').value.trim();if(!v)return toast('主题内容不能为空');n.text=v;m.updated=new Date().toISOString();save();renderMap();toast('已保存')}
function addChild(){const m=currentMap();if(!m)return toast('先新建这个章节的导图');const text=prompt('输入新分支的主题');if(!text||!text.trim())return;const node={id:`node-${Date.now()}`,text:text.trim(),parentId:selectedNodeId,children:[]};m.nodes.push(node);selectedNodeId=node.id;m.updated=new Date().toISOString();save();renderMap()}
function deleteSelectedNode(){const m=currentMap();if(!m||selectedNodeId===m.rootId)return toast('中心主题不能删除');const remove=new Set([selectedNodeId]);let changed=true;while(changed){changed=false;m.nodes.forEach(n=>{if(remove.has(n.parentId)&&!remove.has(n.id)){remove.add(n.id);changed=true}})}m.nodes=m.nodes.filter(n=>!remove.has(n.id));selectedNodeId=m.rootId;save();renderMap();toast('主题已删除')}
function exportMap(){const m=currentMap();if(!m)return toast('先新建这个章节的导图');const svg=$('mindmap-svg').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('viewBox','0 0 960 520');const source=new XMLSerializer().serializeToString(svg);const blob=new Blob([source],{type:'image/svg+xml;charset=utf-8'});downloadBlob(blob,`${m.exam}-${m.chapter}-思维导图.svg`)}

function renderExamSetup(){const exam=$('exam-module')?.value||'HI',mode=$('exam-mode')?.value||'mock';if(!$('exam-bank-info'))return;const all=state.questions.filter(q=>q.exam===exam),sets=[...new Set(all.map(q=>q.chapter).filter(Boolean))],chapters=[...new Set(all.map(q=>q.topicChapter).filter(Boolean))].sort((a,b)=>Number(a.match(/\d+/)?.[0]||99)-Number(b.match(/\d+/)?.[0]||99)),setSelect=$('exam-set'),chapterSelect=$('exam-chapter'),previousSet=setSelect.value,previousChapter=chapterSelect.value;setSelect.innerHTML='<option value="">全部试卷（随机抽题）</option>'+sets.map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');chapterSelect.innerHTML='<option value="">全部章节</option>'+chapters.map(name=>`<option value="${esc(name)}">${esc(name)}</option>`).join('');if(sets.includes(previousSet))setSelect.value=previousSet;if(chapters.includes(previousChapter))chapterSelect.value=previousChapter;$('exam-set-field').classList.toggle('hidden',mode!=='mock');$('exam-chapter-field').classList.toggle('hidden',mode!=='practice');const selectedSet=mode==='mock'?setSelect.value:'',selectedChapter=mode==='practice'?chapterSelect.value:'',pool=examPool(exam,mode),count=all.length;$('start-exam').textContent=mode==='mock'?'开始模拟考试':'开始习题练习';$('exam-bank-info').textContent=count?`题库：${count} 题，${sets.length} 套试卷，${chapters.length} 个章节${mode==='mock'&&selectedSet?`；当前试卷 ${selectedSet}`:''}${mode==='practice'&&selectedChapter?`；当前章节 ${selectedChapter}（${pool.length} 题）`:''}`:'题库载入中或尚未导入；当前可用 3 道 HI 示例题（非官方）';const max=pool.length||sampleQuestions.filter(q=>q.exam===exam).length;const select=$('exam-count');[...select.options].forEach(o=>{o.disabled=Number(o.value)>max});if(Number(select.value)>max)select.value=max>=10?(mode==='mock'&&selectedSet?'50':'10'):String(max||10);if(mode==='mock'&&selectedSet&&max===50)select.value='50'}
function examPool(exam,mode=$('exam-mode')?.value||'mock'){let source=state.questions.filter(q=>q.exam===exam);if(!source.length)source=sampleQuestions.filter(q=>q.exam===exam);if(mode==='mock'){const set=$('exam-set')?.value;if(set)source=source.filter(q=>q.chapter===set)}else{const chapter=$('exam-chapter')?.value;if(chapter)source=source.filter(q=>q.topicChapter===chapter)}return source}
function startExam(){const exam=$('exam-module').value,mode=$('exam-mode').value,pool=examPool(exam,mode),selectedSet=mode==='mock'?$('exam-set').value||'':'',selectedChapter=mode==='practice'?$('exam-chapter').value||'':'';if(mode==='practice'&&!selectedChapter)return toast('请先选择要练习的教材章节');if(!pool.length)return toast('这个范围内还没有题目，请更换试卷或章节');const requested=$('exam-count').value,count=requested==='all'?pool.length:Math.min(Number(requested),pool.length),ordered=selectedSet&&count===pool.length?[...pool]:[...pool].sort(()=>Math.random()-.5);activeExam={exam,mode,set:selectedSet,chapter:selectedChapter,questions:ordered.slice(0,count),answers:Array(count).fill(null),revealed:Array(count).fill(false),index:0,started:new Date().toISOString()};$('exam-setup').classList.add('hidden');$('exam-history').classList.add('hidden');$('exam-result').classList.add('hidden');$('exam-run').classList.remove('hidden');showExamQuestion()}
function showExamQuestion(){const x=activeExam;if(!x)return;const q=x.questions[x.index],revealed=Boolean(x.revealed[x.index]);$('exam-run-label').textContent=`${x.exam} ${x.mode==='practice'?'习题练习':'模拟考'}${x.set?`｜${x.set}`:''}${x.chapter?`｜${x.chapter}`:''}`;$('exam-run-progress').textContent=`第 ${x.index+1} / ${x.questions.length} 题${q.topicChapter?` · ${q.topicChapter}`:''}`;$('exam-question').textContent=q.question;$('exam-answers').innerHTML='';q.options.forEach((o,i)=>{const b=document.createElement('button');b.className='answer-option';b.textContent=`${String.fromCharCode(65+i)}. ${o}`;if(x.answers[x.index]===i)b.classList.add('selected');if(revealed&&i===Number(q.answer))b.classList.add('correct');if(revealed&&x.answers[x.index]===i&&i!==Number(q.answer))b.classList.add('wrong');b.onclick=()=>{x.answers[x.index]=i;x.revealed[x.index]=false;showExamQuestion()};$('exam-answers').appendChild(b)});$('exam-reference').classList.toggle('hidden',!revealed);$('exam-reference').textContent=revealed?`正确答案：${String.fromCharCode(65+Number(q.answer))}. ${q.options[q.answer]??''}${q.explanation?`；解析：${q.explanation}`:''}`:'';$('view-exam-answer').disabled=x.answers[x.index]===null;$('exam-prev').disabled=x.index===0;$('exam-next').classList.toggle('hidden',x.index===x.questions.length-1);$('submit-exam').classList.toggle('hidden',x.index!==x.questions.length-1);$('exam-answered-count').textContent=`已答 ${x.answers.filter(a=>a!==null).length} / ${x.questions.length} 题`}
function moveExam(dir){if(!activeExam)return;activeExam.index=Math.max(0,Math.min(activeExam.questions.length-1,activeExam.index+dir));showExamQuestion()}
function returnToExamSetup(){if(activeExam&&!$('exam-run').classList.contains('hidden')&&activeExam.answers.some(a=>a!==null)&&!confirm('返回选题后，当前答题进度会清除。确定返回吗？'))return;activeExam=null;$('exam-run').classList.add('hidden');$('exam-result').classList.add('hidden');$('exam-setup').classList.remove('hidden');$('exam-history').classList.remove('hidden');renderExamHistory();renderExamSetup()}function submitExam(){const unanswered=activeExam.answers.filter(a=>a===null).length;if(unanswered&&!confirm(`还有 ${unanswered} 题未作答，仍要交卷吗？`))return;const x=activeExam;let score=0;x.questions.forEach((q,i)=>{if(Number(x.answers[i])===Number(q.answer))score++});const record={exam:x.exam,set:x.set||x.chapter||'',chapter:x.chapter||'',total:x.questions.length,score,percent:Math.round(score/x.questions.length*100),date:new Date().toISOString(),questions:x.questions.map((q,i)=>{const selected=x.answers[i]===null?null:Number(x.answers[i]),answer=Number(q.answer);return {question:q.question,chapter:q.topicChapter||q.chapter||x.chapter||'',yourAnswer:selected===null?'未作答':`${String.fromCharCode(65+selected)}. ${q.options[selected]??''}`,correctAnswer:`${String.fromCharCode(65+answer)}. ${q.options[answer]??''}`,isCorrect:selected===answer,explanation:q.explanation||''}})};state.history.unshift(record);state.history=state.history.slice(0,30);save();$('exam-run').classList.add('hidden');$('exam-result').classList.remove('hidden');$('exam-result').innerHTML=`<span class="eyebrow">本次结果</span><h3>${esc(x.set||x.chapter||x.exam)} ${x.mode==='practice'?'习题练习完成':'模拟考试完成'}</h3><div class="result-score">${score} / ${x.questions.length}</div><p>正确率 ${record.percent}%</p><button class="button primary" id="back-exam-setup">返回选题</button><div class="result-reviews">${record.questions.map((q,i)=>`<div class="result-review"><strong class="${q.isCorrect?'result-correct':'result-wrong'}">${i+1}. ${q.isCorrect?'答对':'答错'}：${esc(q.question)}</strong><div>你的答案：${esc(q.yourAnswer)}</div><div>正确答案：${esc(q.correctAnswer)}</div>${q.explanation?`<div>解析：${esc(q.explanation)}</div>`:''}</div>`).join('')}</div>`;$('back-exam-setup').onclick=returnToExamSetup;renderExamHistory()}
function renderExamHistory(){const el=$('exam-history-list');if(!el)return;el.innerHTML=state.history.slice(0,7).map(r=>{const name=esc(r.set||r.chapter||r.exam),date=new Date(r.date).toLocaleDateString('zh-CN'),notice=r.detailsStatus==='answers-not-saved'?'<p class="history-no-details">这条旧记录只保存了总分，没有保存逐题作答。因此以下列出该章 19 道题的标准答案和解析，但无法判断本次具体哪 5 题答错。</p>':'',details=Array.isArray(r.questions)&&r.questions.length?`${notice}${r.questions.map((q,i)=>{const stateLabel=q.isCorrect===true?'答对':q.isCorrect===false?'答错':'作答未留存',stateClass=q.isCorrect===true?'result-correct':q.isCorrect===false?'result-wrong':'result-unknown';return `<div class="result-review"><strong class="${stateClass}">${i+1}. ${stateLabel}：${esc(q.question)}</strong>${q.chapter?`<div class="history-question-chapter">${esc(q.chapter)}</div>`:''}<div>你的答案：${esc(q.yourAnswer||'未作答')}</div><div>正确答案：${esc(q.correctAnswer||'未记录')}</div>${q.explanation?`<div class="history-explanation">解析：${esc(q.explanation)}</div>`:''}</div>`}).join('')}`:'<p class="history-no-details">这条成绩是在逐题记录功能上线前完成的，题目详情没有保存。</p>';return `<details class="history-record"><summary class="history-item"><span>${name} · ${date}</span><strong>${r.score}/${r.total} · ${r.percent}% <small>${r.questions?.length?'点开查看答题详情':'点开查看'}</small></strong></summary><div class="history-details">${details}</div></details>`}).join('')||'<div class="empty-state">完成一套模拟题后，成绩会显示在这里。</div>'}
function downloadBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
function downloadBackup(){const blob=new Blob([JSON.stringify({app:'HI学习助手',version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:'application/json'});downloadBlob(blob,`保险学习助手备份-${todayKey()}.json`);toast('备份已下载')}
function importBackup(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result),incoming=data.state||data;if(!Array.isArray(incoming.terms)||!Array.isArray(incoming.maps))throw new Error('文件格式不正确');if(!confirm('导入会替换当前浏览器里的学习数据。建议先下载当前数据备份。继续吗？'))return;state=mergeWithSeedTerms(incoming);save(false);Promise.resolve(window.CloudSync?.syncNow?.()).finally(()=>location.reload())}catch(e){toast(`导入失败：${e.message}`)}};reader.readAsText(file)}
function parseCSV(text){const rows=[];let row=[],field='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++}else if(c==='"')quoted=false;else field+=c}else if(c==='"')quoted=true;else if(c===','){row.push(field);field=''}else if(c==='\n'){row.push(field);rows.push(row);row=[];field=''}else if(c!=='\r')field+=c}row.push(field);if(row.some(v=>v!==''))rows.push(row);if(!rows.length)return[];const headers=rows.shift().map(h=>h.trim().toLowerCase());return rows.filter(r=>r.some(v=>v.trim())).map(r=>Object.fromEntries(headers.map((h,i)=>[h,(r[i]||'').trim()]))) }
function importQuestionFile(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{let rows;if(file.name.toLowerCase().endsWith('.csv'))rows=parseCSV(reader.result);else{const x=JSON.parse(reader.result);rows=Array.isArray(x)?x:(x.questions||[])}const qs=rows.map((q,i)=>{const options=Array.isArray(q.options)?q.options:String(q.options||'').split('|').map(s=>s.trim()).filter(Boolean);let answer=q.answer;if(typeof answer==='string'&&!/^\d+$/.test(answer)){const letter=answer.toUpperCase().charCodeAt(0)-65;answer=letter>=0&&letter<options.length?letter:options.indexOf(answer)}answer=Number(answer);if(!EXAMS.includes(String(q.exam||'').toUpperCase())||!q.question||options.length<2||!Number.isInteger(answer)||answer<0||answer>=options.length)throw new Error(`第 ${i+1} 题的考试、题目、选项或答案格式不正确`);return {id:`q-${Date.now()}-${i}`,exam:String(q.exam).toUpperCase(),chapter:q.chapter||'',question:q.question,options,answer,explanation:q.explanation||''}});if(!qs.length)throw new Error('没有找到题目');state.questions.push(...qs);save();renderExamSetup();$('import-status').textContent=`成功导入 ${qs.length} 道题。`;toast(`已导入 ${qs.length} 道题`)}catch(e){$('import-status').textContent=`导入失败：${e.message}`;toast(`导入失败：${e.message}`)}};reader.readAsText(file)}
function downloadQuestionTemplate(){const template={questions:[{exam:'HI',chapter:'Chapter 1',question:'在这里填写题目',options:['选项 A','选项 B','选项 C','选项 D'],answer:1,explanation:'在这里填写解析'}]};downloadBlob(new Blob([JSON.stringify(template,null,2)],{type:'application/json'}),'模拟题库模板.json')}
function clearData(){if(!confirm('确定清除当前浏览器的所有学习数据吗？建议先下载备份。'))return;localStorage.removeItem(KEY);location.reload()}
window.StudyApp={readState:()=>state,replaceState(next){state=mergeWithSeedTerms(next);save(false,false);renderStudy(false,false);renderMap();renderExamSetup();renderExamHistory()},saveLocal(){save(false,false)}};
async function loadQuestionBank(){try{const response=await fetch('./materials/hi-mock-exams/manifest.json');if(!response.ok)throw new Error('试卷目录载入失败');const manifest=await response.json();const banks=await Promise.all(manifest.sets.map(async set=>{const r=await fetch(`./materials/hi-mock-exams/${set.file}`);if(!r.ok)throw new Error(`${set.chapter} 载入失败`);return r.json()}));const bankQuestions=banks.flatMap((bank,i)=>(bank.questions||[]).map(q=>({...q,exam:manifest.exam,chapter:manifest.sets[i].chapter}))),byId=new Map(bankQuestions.map(q=>[q.id,q]));let changed=false;for(const q of state.questions){const bankQuestion=byId.get(q.id);if(bankQuestion?.topicChapter&&q.topicChapter!==bankQuestion.topicChapter){q.topicChapter=bankQuestion.topicChapter;q.updated=new Date().toISOString();changed=true}if(bankQuestion?.explanation&&q.explanation!==bankQuestion.explanation){q.explanation=bankQuestion.explanation;q.updated=new Date().toISOString();changed=true}}const explanationsByText=new Map(bankQuestions.map(q=>[String(q.question||'').replace(/\s+/g,' ').trim().toLowerCase(),q.explanation]));for(const record of state.history||[]){for(const item of record.questions||[]){const key=String(item.question||'').replace(/\s+/g,' ').trim().toLowerCase(),explanation=explanationsByText.get(key);if(explanation&&!item.explanation){item.explanation=explanation;changed=true}}}const priorChapter3=state.history.find(r=>r.exam==='HI'&&(r.set==='Chapter 3'||r.chapter==='Chapter 3')&&Number(r.total)===19&&Number(r.score)===14&&(!Array.isArray(r.questions)||!r.questions.length));const chapter3Questions=bankQuestions.filter(q=>q.topicChapter==='Chapter 3');if(priorChapter3&&chapter3Questions.length===19){priorChapter3.detailsStatus='answers-not-saved';priorChapter3.questions=chapter3Questions.map(q=>({question:q.question,chapter:q.topicChapter,yourAnswer:'原记录未保存本题作答',correctAnswer:`${String.fromCharCode(65+Number(q.answer))}. ${q.options[q.answer]??''}`,isCorrect:null,explanation:q.explanation||''}));changed=true}const ids=new Set(state.questions.map(q=>q.id)),fresh=bankQuestions.filter(q=>!ids.has(q.id));if(fresh.length){state.questions.push(...fresh);changed=true}if(changed){save(false,false);renderExamSetup();window.CloudSync?.scheduleSave(500)}}catch(error){console.warn(error.message)}}
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').then(registration=>registration.update()).catch(()=>{}));
init();loadQuestionBank();

