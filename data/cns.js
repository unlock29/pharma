window.registerPharmaUnit(
  {
    id: "cns",
    name: "中樞神經・精神科用藥",
    en: "CNS & Psychiatry Pharmacology",
    icon: "🧠",
    color: "#4F46E5",
    subs: [
      { id: "sedatives", name: "抗焦慮・鎮靜安眠", color: "#4F46E5" },
      { id: "antidepressants", name: "抗憂鬱與躁鬱症", color: "#7C3AED" },
      { id: "antipsychotics", name: "抗精神病藥物", color: "#9333EA" },
      { id: "neurodegenerative", name: "抗帕金森與阿茲海默", color: "#0284C7" },
      { id: "antiepileptics", name: "抗癲癇藥物", color: "#DC2626" },
      { id: "opioids_migraine_addiction", name: "鴉片・偏頭痛・成癮", color: "#BE123C" }
    ]
  },
  [
    // ==================== 抗焦慮・鎮靜安眠 ====================
    {
      id: "cns-sed-1", sub: "sedatives",
      title: "Benzodiazepines (BZD) 分類・機轉・Onset・解毒",
      sci: "Triazolam / Oxazepam / Alprazolam / Lorazepam / Diazepam / Flumazenil",
      prompt: "增加開啟「頻率」、不經肝產生活性代謝物三藥、Onset 排序、短中長效代表與首選",
      fields: [
        { l: "BZD 核心機轉與特性（-zepam / -zolam）", v: "• 機轉：結合 GABA-A 受器（α/γ 介面），<span class='hi'>增加 Cl⁻ 通道開啟「頻率」(107-1)</span>（需有內生性 GABA 才有效）<br>• 特性：<span class='hi'>治療指數 (TI) 大</span>、增加 <span class='hi'>Stage 2 睡眠</span>、減少 REM 與慢波睡眠<br>• 專屬拮抗解毒劑：<span class='hi'>Flumazenil</span><br>• <span class='hi'>不經肝代謝產生活性產物（肝差首選）</span>：<strong>Oxazepam、Lorazepam、Estazolam (106-2)</strong>（另有 Temazepam）<br>• <span class='hi'>Onset 速度排序 (106-2)</span>：<strong>Triazolam &gt; Diazepam &gt; Chlordiazepoxide &gt; Oxazepam / Lorazepam / Temazepam</strong>" },
        { l: "短效 ＆ 中效 BZD", v: "• <strong>短效</strong>：<span class='hi'>Triazolam</span>（易致<span class='hi'>反彈性失眠</span>）、<strong>Oxazepam</strong>、<strong>Midazolam</strong>（麻醉誘導）<br>• <strong>中效</strong>：<span class='hi'>Alprazolam</span>（<span class='hi'>恐慌症／懼曠症首選</span>）、<strong>Flunitrazepam (FM2)</strong>、<strong>Lorazepam</strong>、<strong>Estazolam</strong>、<strong>Temazepam</strong>" },
        { l: "長效 BZD", v: "• <span class='hi'>Diazepam</span>（<span class='hi'>癲癇重積／大發作首選</span>、肌鬆、酒精戒斷）<br>• <strong>Clonazepam</strong>（抗癲癇）、<strong>Quazepam</strong>、<strong>Prazepam</strong>、<span class='hi'>Flurazepam（效期最長）</span>、<strong>Clorazepate</strong>、<strong>Chlordiazepoxide</strong>（酒精戒斷）" }
      ]
    },
    {
      id: "cns-sed-2", sub: "sedatives",
      title: "Barbiturates・Z-drugs・Buspirone・Ramelteon",
      sci: "Thiopental / Phenobarbital / Zolpidem / Buspirone / Ramelteon / Chloral hydrate",
      prompt: "增加開啟「時間」、紫質症禁忌、BZ1 選擇性、5-HT1A 純抗焦慮、褪黑激素受器",
      fields: [
        { l: "Barbiturates (-obarbital)", v: "• 機轉：<span class='hi'>增加 GABA-A Cl⁻ 通道開啟「時間」(107-1)</span>，高濃度可直接打開通道<br>• 特性：<span class='hi'>TI 小易呼吸抑制</span>（中毒靠<span class='hi'>鹼化尿液 NaHCO₃</span> 加速排出）、<span class='hi'>強力誘導 CYP450</span>；<span class='hi'>禁用於紫質症 (Porphyria) 與氣喘</span><br>• 分類：超短效 <strong>Thiopental / Hexobarbital</strong>；短效 <strong>Secobarbital / Pentobarbital</strong>；中效 <strong>Amobarbital</strong>；長效 <span class='hi'>Phenobarbital</span>（抗癲癇，為 Primidone 代謝物）" },
        { l: "Z-drugs ＆ Buspirone", v: "• <span class='hi'>Z-drugs（Zaleplon、Zolpidem、Zopiclone）</span>：選擇性作用於 <span class='hi'>BZ1 (α1) 受器</span>，<span class='hi'>純安眠</span>（無抗焦慮／肌鬆／抗癲癇），<span class='hi'>可被 Flumazenil 拮抗</span>；副作用：<span class='hi'>夢遊增加</span><br>• <span class='hi'>Buspirone</span>：<span class='hi'>5-HT1A 部分致效劑</span>，<span class='hi'>純抗焦慮</span>（無鎮靜／不加成酒精），<span class='hi'>Onset 慢需 1~2 週</span>" },
        { l: "其他鎮靜安眠藥", v: "• <span class='hi'>Ramelteon</span>：<span class='hi'>Melatonin 受器 (MT1/MT2) 致效劑</span>，治入睡困難型失眠 <span class='hi'>(107-1)</span>，無成癮性<br>• <strong>抗組織胺 H1</strong>：Hydroxyzine、Diphenhydramine<br>• <strong>Chloral hydrate</strong>：具肝癌風險，小兒檢查低劑量鎮靜｜<strong>Ethanol</strong>" }
      ]
    },

    // ==================== 抗憂鬱與躁鬱症 ====================
    {
      id: "cns-dep-1", sub: "antidepressants",
      title: "抗憂鬱劑（上）：TCA・SSRI・SNRI・SARI",
      sci: "Amitriptyline / Imipramine / Fluoxetine / Venlafaxine / Duloxetine / Trazodone",
      prompt: "TCA 中毒解毒與神經痛、SSRI 血清素症候群、SNRI 不影響 P450、Trazodone 陰莖持續勃起",
      fields: [
        { l: "① TCA（-ipramine / -triptyline）", v: "• 機轉：抑制 NE / 5-HT 回收 ＋ <span class='hi'>阻斷 M1 / H1 / α1</span> ＋ 抑制心臟 Na⁺ 通道（心律不整）<br>• 代表藥：<span class='hi'>Imipramine</span>（治<span class='hi'>小兒夜尿</span>）、Desipramine、Clomipramine (OCD)、<span class='hi'>Amitriptyline</span>（鎮靜強、防偏頭痛、慢性神經痛）、Protriptyline、Nortriptyline、Doxepin<br>• 中毒解毒：<span class='hi'>NaHCO₃（矯正心臟 Na⁺ 通道阻斷與酸中毒）</span>、<strong>Physostigmine</strong>（解抗 M 中樞症狀）" },
        { l: "② SSRI（憂鬱症一線首選）", v: "• 代表藥：<span class='hi'>Fluoxetine、Paroxetine、Fluvoxamine（強迫症 OCD）、Sertraline、Citalopram、Escitalopram</span><br>• 特性：抑制 CYP450（尤 Fluoxetine / Paroxetine）、<span class='hi'>禁併 MAOI（引發 Serotonergic syndrome）</span>、性功能障礙、<span class='hi'>不可突然停藥</span>" },
        { l: "③ SNRI ＆ ④ SARI (-zodone)", v: "• <strong>SNRI</strong>：<span class='hi'>Venlafaxine (106-2)</span>、Desvenlafaxine、<span class='hi'>Duloxetine</span>（兼治糖尿病神經痛）、Milnacipran；<span class='hi'>對 CYP450 影響小</span><br>• <strong>SARI</strong>：<span class='hi'>Trazodone</span>（低劑量安眠、高劑量抗憂鬱、較無性功能障礙，特有副作用<span class='hi'>陰莖持續勃起 Priapism</span>）；<strong>Nefazodone</strong>（嚴重肝毒性）" }
      ]
    },
    {
      id: "cns-dep-2", sub: "antidepressants",
      title: "抗憂鬱劑（下）：MAOI・NaSSA・NDRI・NRI ＆ Lithium",
      sci: "Phenelzine / Moclobemide / Mirtazapine / Bupropion / Lithium",
      prompt: "MAOI 停藥 2 週與起司效應、Mirtazapine 增重鎮靜、Bupropion 戒菸、Lithium 機轉與致畸胎",
      fields: [
        { l: "⑤ MAOI（單胺氧化酶抑制劑）", v: "• 不可逆非選擇性：<strong>Tranylcypromine、Phenelzine、Isocarboxazid</strong><br>• 禁忌：禁食 <span class='hi'>Tyramine（高血壓危象）</span>、<span class='hi'>禁併 SSRI / L-dopa / TCA（換藥須停藥 2 週）</span><br>• 選擇性：<span class='hi'>Moclobemide</span>（可逆 MAO-A，較無起司效應）、<span class='hi'>Selegiline</span>（MAO-B，治帕金森氏症）" },
        { l: "⑥ NaSSA・⑦ NDRI・⑧ NRI", v: "• <strong>NaSSA — <span class='hi'>Mirtazapine</span></strong>：阻斷 <span class='hi'>α2 / 5-HT2A / 5-HT3 / H1</span>；<span class='hi'>食慾增／體重增加、鎮靜</span>、較無性功能障礙<br>• <strong>NDRI — <span class='hi'>Bupropion</span></strong>：抗憂鬱＋<span class='hi'>戒菸</span>（比較：Varenicline 為 α4β2 部分致效劑）；抑制 CYP450（CYP2D6）、較無性障礙、高劑量誘發癲癇<br>• <strong>NRI</strong>：<strong>Amoxapine、Maprotiline</strong>" },
        { l: "情緒安定劑 — Lithium（躁鬱症首選）", v: "• 機轉：<span class='hi'>抑制 IP3 回收變回 PIP2 → 抑制 Gq 訊息路徑</span>（抑 Inositol monophosphatase）<br>• 特性：TI 極小需監測血中濃度；副作用：甲狀腺低下、腎因性尿崩症、震顫；<span class='hi'>孕婦禁用（胎兒心臟異常 Ebstein anomaly）</span>", tx: true }
      ]
    },

    // ==================== 抗精神病藥物 ====================
    {
      id: "cns-psy-1", sub: "antipsychotics",
      title: "傳統抗精神病藥（Typical Antipsychotics，抗 D2）",
      sci: "Chlorpromazine / Thioridazine / Fluphenazine / Haloperidol / Thiothixene",
      prompt: "抗 D2 造成 EPS 與泌乳素↑、高 Potency vs 低 Potency 副作用光譜、Tourette 一線",
      fields: [
        { l: "機轉與副作用通則", v: "• 機轉：阻斷中腦邊緣路徑 <span class='hi'>D2 受器</span> → 有效抑制正性症狀（妄想/幻覺），但<span class='hi'>可能惡化負性症狀 (106-1)</span><br>• 阻斷黑質紋狀體 D2 → <span class='hi'>椎體外徑路症狀 (EPS)</span>；阻斷結節漏斗 D2 → <span class='hi'>高泌乳激素血症 (Prolactin↑)</span><br>• <strong>高 Potency</strong>：<span class='hi'>EPS 強</span>，抗 M / α1 / H1 弱｜<strong>低 Potency</strong>：<span class='hi'>鎮靜、姿態低血壓、抗 M 強</span>，EPS 較弱" },
        { l: "低 Potency 代表藥", v: "• <span class='hi'>Chlorpromazine</span>：<span class='hi'>最鎮靜、最易姿態低血壓</span>、可治<span class='hi'>頑固性打嗝</span>、治 Amphetamine 精神分裂、<span class='hi'>禁用於癲癇患者</span><br>• <strong>Thioridazine</strong>：視網膜色素沉著、心臟 QT 延長" },
        { l: "高 Potency 代表藥", v: "• <span class='hi'>Haloperidol</span>：<span class='hi'>妥瑞氏症 (Tourette syndrome) 一線首選</span>、<span class='hi'>EPS 最強</span>、誘導 P450、<span class='hi'>解 Amphetamine 中毒</span><br>• <strong>Fluphenazine</strong>（長效針劑）、<strong>Thiothixene</strong>" }
      ]
    },
    {
      id: "cns-psy-2", sub: "antipsychotics",
      title: "非典型抗精神病藥（Atypical，抗 D2 + 5-HT2A）",
      sci: "Clozapine / Olanzapine / Quetiapine / Risperidone / Ziprasidone / Aripiprazole",
      prompt: "少 EPS 與泌乳素、Clozapine 顆粒球缺乏症、Olanzapine 增重、Aripiprazole D2 部分致效",
      fields: [
        { l: "非典型通則 ＆ Clozapine（必考！）", v: "• 通則：同時阻斷 <span class='hi'>5-HT2A ＆ D2</span>，同時改善正／負性症狀，<span class='hi'>較少 EPS 與 Prolactin↑</span>，但易致代謝症候群（增重、高血糖、高血脂）<br>• <span class='hi'>Clozapine</span>：難治型精神分裂首選，幾乎無 EPS；致命副作用：<span class='hi'>2% 顆粒性白血球缺乏症 (Agranulocytosis 107-1)</span>（需定期抽血監測 WBC）、<span class='hi'>流口水↑、體重↑、誘發癲癇、夜尿</span>" },
        { l: "Olanzapine ・ Quetiapine ・ Risperidone", v: "• <span class='hi'>Olanzapine</span>：<span class='hi'>與 D2 親和力弱 (109-1)</span>，代謝副作用（體重增加）顯著<br>• <strong>Quetiapine</strong>：鎮靜強，可用於帕金森氏症合併精神病<br>• <span class='hi'>Risperidone</span>：臨床一線常用；劑量 <span class='hi'>&gt;6 mg/day 易致 EPS 與低血壓</span>、較易升泌乳激素" },
        { l: "Ziprasidone ・ Aripiprazole ・ Amisulpride", v: "• <span class='hi'>Ziprasidone</span>：較不增重，但注意 <span class='hi'>QT 延長 (QT prolongation)</span><br>• <span class='hi'>Aripiprazole</span>：<span class='hi'>D2 受器部分致效劑 (Partial agonist)</span>，兼具穩定多巴胺作用，少增重少泌乳素↑<br>• <strong>Amisulpride</strong>：選擇性阻斷 <span class='hi'>D2 / D3 受器</span>" }
      ]
    },

    // ==================== 抗帕金森與阿茲海默 ====================
    {
      id: "cns-nd-1", sub: "neurodegenerative",
      title: "抗帕金森氏症用藥（DA↑，ACh↓）",
      sci: "Levodopa / Carbidopa / Entacapone / Selegiline / Pramipexole / Amantadine / Benztropine",
      prompt: "L-dopa 禁 Vit B6 與 ON-OFF 救援、COMT-i 肝毒比較、MAO-B、麥角 vs 非麥角 DA 致效劑",
      fields: [
        { l: "① Levodopa (+DDCi) ・ ② COMT-i ・ ③ MAO-B-i", v: "• <span class='hi'>Levodopa + Carbidopa / Benserazide (106-1)</span>：老人首選（DDCi 阻周邊轉 DA 減噁心）；<span class='hi'>禁併 Vit B6</span>（加速周邊代謝）；<span class='hi'>Domperidone</span> 防吐；ON-OFF 現象用 <span class='hi'>Apomorphine</span> 救援；副作用：異動症、褐尿<br>• <strong>COMT 抑制劑 (-capone)</strong>：<span class='hi'>Tolcapone</span>（中樞＋周邊，具<span class='hi'>肝毒性</span>）；<span class='hi'>Entacapone</span>（僅周邊，<span class='hi'>無肝毒</span>，橘尿）<br>• <strong>MAO-B 抑制劑 (-giline)</strong>：<span class='hi'>Selegiline</span>、<span class='hi'>Rasagiline (108-2)</span>" },
        { l: "④ DA 受器致效劑（麥角 vs 非麥角）", v: "• <strong>Ergot (麥角類)</strong>：<span class='hi'>Bromocriptine (108-1，兼治肢端肥大症／退乳)</span>、<strong>Pergolide</strong>（心臟瓣膜纖維化）<br>• <strong>Non-ergot (非麥角類)</strong>：<span class='hi'>Pramipexole</span>（D3 選擇性，<span class='hi'>年輕早期首選＋神經保護</span>）、<strong>Ropinirole</strong> (D2)、<strong>Rotigotine</strong> (貼片)、<span class='hi'>Apomorphine</span>（皮下注射，ON-OFF 急性救援）" },
        { l: "⑤ Amantadine ＆ ⑥ 抗膽鹼 (抗 M)", v: "• <span class='hi'>Amantadine</span>：促 DA 釋放＋阻斷 M2（原抗 A 型流感）＋阻斷 <span class='hi'>NMDA</span>；特有副作用：<span class='hi'>網狀青斑 (Livedo reticularis)</span><br>• <strong>抗 M 藥物</strong>（主要改善 <span class='hi'>Tremor 與 Rigidity</span>，對 Bradykinesia 效差）：<strong>Benztropine、Biperiden、Trihexyphenidyl、Procyclidine、Orphenadrine</strong>" }
      ]
    },
    {
      id: "cns-nd-2", sub: "neurodegenerative",
      title: "抗阿茲海默症用藥（AChE-i ＆ Memantine）",
      sci: "Rivastigmine / Donepezil / Galantamine / Memantine",
      prompt: "三種中樞 AChE 抑制劑及其心血管副作用、中重度 AD 專用 NMDA 阻斷劑",
      fields: [
        { l: "中樞 AChE 抑制劑（輕至中度 AD）", v: "• 代表藥：<span class='hi'>Rivastigmine、Donepezil、Galantamine (107-2)</span>（增加中樞乙醯膽鹼濃度）<br>• 副作用：腸胃不適（噁心腹瀉）、<span class='hi'>心血管抑制（心搏過緩、低血壓）</span>" },
        { l: "NMDA 受器阻斷劑（中重度 AD）", v: "• <span class='hi'>Memantine (107-2)</span>：非競爭性阻斷 <span class='hi'>NMDA 受器</span>，減少 Glutamate 興奮性神經毒性，用於<span class='hi'>中重度阿茲海默症</span>", tx: true }
      ]
    },

    // ==================== 抗癲癇藥物 ====================
    {
      id: "cns-epi-1", sub: "antiepileptics",
      title: "傳統抗癲癇藥物（CBZ・Phenytoin・Ethosuximide・VPA・PB）",
      sci: "Carbamazepine / Oxcarbazepine / Phenytoin / Ethosuximide / Valproic acid / Phenobarbital",
      prompt: "三叉神經痛、牙齦增生與非線性動力學、失神小發作首選、最廣效抑 P450、嬰兒首選",
      fields: [
        { l: "Na⁺ 通道阻斷：Carbamazepine / Oxcarbazepine / Phenytoin", v: "• <span class='hi'>Carbamazepine (CBZ)</span>：阻 Na⁺；兼治<span class='hi'>三叉神經痛、躁鬱症</span>；副作用：複視、再生不良性貧血、<span class='hi'>Agranulocytosis、SJS</span>、誘導 P450<br>• <strong>Oxcarbazepine</strong>：代謝成 MHD，較不過敏、較少誘導 P450，但易致<span class='hi'>低血鈉</span><br>• <span class='hi'>Phenytoin</span>（IV/IM 前驅藥 <strong>Fosphenytoin</strong>）：阻 Na⁺；<span class='hi'>非線性 (飽和) 動力學</span>、<span class='hi'>禁混 D5W</span>；副作用：<span class='hi'>牙齦增厚、多毛、SJS、↓Vit D / K / 葉酸 / B12 / insulin</span>、誘導 P450" },
        { l: "T-type Ca²⁺ 阻斷：Ethosuximide", v: "• <span class='hi'>Ethosuximide</span>：專一阻斷視丘 <span class='hi'>T-type Ca²⁺ 通道</span>，<span class='hi'>失神性小發作 (Absence) 首選 (107-1)</span>；副作用：腸胃不適、SJS" },
        { l: "廣效 Valproic acid ＆ 嬰兒 Phenobarbital / Primidone", v: "• <span class='hi'>Valproic acid (VPA)</span>：多重機轉（阻 Na⁺ / Ca²⁺ / NMDA ＋ ↑GABA），<span class='hi'>最廣效</span>、兼治躁鬱症與<span class='hi'>預防偏頭痛 (107-1)</span>；<span class='hi'>抑制 CYP450</span>；副作用：<span class='hi'>血小板↓、致命肝毒性、神經管缺陷畸胎</span><br>• <span class='hi'>Phenobarbital</span>：<span class='hi'>2 歲以下嬰兒癲癇首選</span>、誘導 P450｜<strong>Primidone</strong>：體內轉為 Phenobarbital｜<strong>BZD</strong>（Diazepam / Lorazepam）" }
      ]
    },
    {
      id: "cns-epi-2", sub: "antiepileptics",
      title: "新一代抗癲癇藥物 ＆ 國考必背統整表",
      sci: "Lamotrigine / Topiramate / Gabapentin / Pregabalin / Vigabatrin / Levetiracetam",
      prompt: "SV2A 結合、尿路結石、神經痛首選、SJS 四藥、畸胎四藥、廣效四星、失神小發作四藥",
      fields: [
        { l: "新一代抗癲癇藥物機轉與特色", v: "• <span class='hi'>Lamotrigine</span>：阻 Na⁺，最廣效之一、兼治 Bipolar；副作用：<span class='hi'>SJS</span><br>• <span class='hi'>Topiramate (109-1)</span>：阻 Na⁺/Ca²⁺/AMPA ＋ 促 GABA；副作用：<span class='hi'>尿道結石、體重減輕、畸胎</span>｜<strong>Zonisamide</strong>（Na⁺/Ca²⁺）<br>• <span class='hi'>Gabapentin / Pregabalin</span>：結合 <span class='hi'>Ca²⁺ 通道 α2δ 單元</span> ↓Glutamate；治<span class='hi'>三叉神經痛、帶狀皰疹後神經痛、糖尿病神經痛</span><br>• <strong>Tiagabine</strong>（抑 GABA 回收）｜<strong>Vigabatrin</strong>（不可逆抑 GABA transaminase，視野缺損）｜<strong>Felbamate</strong>（NMDA/GABA，肝毒／再障）<br>• <span class='hi'>Levetiracetam (107-2)(108-1)</span>：結合突觸囊泡蛋白 <span class='hi'>SV2A</span>，原型經尿排出、少藥物交互作用<br>• <strong>Trimethadione</strong>：失神性小發作；副作用：<span class='hi'>晝盲症、畸胎</span>" },
        { l: "國考高頻統整（必背！）", v: "• <strong>癲癇重積首選</strong>：<span class='hi'>Diazepam</span>（或 Lorazepam）<br>• <strong>廣效四星（局部＋大發作＋小發作＋肌陣攣）</strong>：<span class='hi'>Valproic acid、Lamotrigine</span><br>• <strong>失神性小發作</strong>：<span class='hi'>Ethosuximide、Valproic acid、Lamotrigine、Trimethadione</span><br>• <strong>SJS 風險</strong>：<span class='hi'>Carbamazepine、Phenytoin、Ethosuximide、Lamotrigine</span><br>• <strong>致畸胎</strong>：<span class='hi'>Carbamazepine、Valproic acid、Phenytoin、Topiramate</span><br>• <strong>誘導 P450</strong>：Carbamazepine、Phenytoin、Phenobarbital ｜ <strong>抑制 P450</strong>：<span class='hi'>Valproic acid</span>", tx: true }
      ]
    },

    // ==================== 鴉片・偏頭痛・成癮 ====================
    {
      id: "cns-opi-1", sub: "opioids_migraine_addiction",
      title: "類鴉片止痛藥（Opioids）強度・分類・禁忌・拮抗劑",
      sci: "Morphine / Meperidine / Fentanyl / Methadone / Codeine / Nalbuphine / Naloxone",
      prompt: "不會產生耐受性的兩大症狀、強度排序、Meperidine 特性、混合型無呼吸抑制、解毒劑",
      fields: [
        { l: "機轉・不耐受症狀・禁忌・強度排序", v: "• 機轉：作用於 <span class='hi'>μ / κ 受器 (Gi)</span> → 關突觸前 Ca²⁺、開突觸後 K⁺（過極化）<br>• <span class='hi'>不會產生耐受性 (No tolerance) 的兩大症狀</span>：<strong>縮瞳 (Miosis)、便祕 (Constipation)</strong><br>• <strong>五大禁忌</strong>：腦外傷 (<span class='hi'>ICP↑</span>)、膽絞痛、BPH、氣喘、孕婦<br>• <span class='hi'>止痛強度排序 (109-2)</span>：<strong>Heroin &gt; Fentanyl &gt; Morphine ≈ Methadone &gt; Meperidine</strong>" },
        { l: "強效 ＆ 中輕度致效劑", v: "• <strong>強效</strong>：<span class='hi'>Morphine</span>（治<span class='hi'>急性肺水腫</span>；代謝物 <span class='hi'>M6G</span> 止痛更強）、<span class='hi'>Meperidine</span>（產科止痛、弱抗 M <span class='hi'>反而散瞳</span>、代謝物 <span class='hi'>Normeperidine 致痙攣</span>）、Heroin、<span class='hi'>Methadone</span>（口服長效，<span class='hi'>鴉片戒斷維持</span>）、<strong>Fentanyl / Sufentanil / Alfentanil / Remifentanil</strong><br>• <strong>中輕度</strong>：<span class='hi'>Codeine</span>（鎮咳）、<strong>Oxycodone / Hydrocodone / Dihydrocodone</strong>；止瀉不進中樞：<strong>Diphenoxylate / Difenoxin / Loperamide</strong>" },
        { l: "混合／部分致效劑 ＆ 拮抗劑", v: "• <strong>混合／部分</strong>：<span class='hi'>Buprenorphine</span>（Partial μ 致效劑，用於<span class='hi'>鴉片戒斷</span>）、<span class='hi'>Nalbuphine (109-1)</span>（<span class='hi'>κ 致效 / μ 拮抗，較無呼吸抑制</span>）、<strong>Pentazocine、Butorphanol</strong><br>• <strong>拮抗劑</strong>：<span class='hi'>Naloxone</span>（IV 短效，<span class='hi'>鴉片過量急救首選</span>）、<span class='hi'>Naltrexone</span>（口服長效，治<span class='hi'>酒癮</span>與鴉片成癮）、<strong>Nalmefene</strong>", tx: true }
      ]
    },
    {
      id: "cns-mig-1", sub: "opioids_migraine_addiction",
      title: "偏頭痛 ＆ 各類頭痛用藥",
      sci: "Acetaminophen / Propranolol / Ergotamine / Methysergide / Sumatriptan",
      prompt: "Tension vs Cluster 頭痛首選、偏頭痛預防、麥角生物鹼與腹膜後纖維化、5-HT1D 致效劑",
      fields: [
        { l: "各類頭痛首選 ＆ 偏頭痛預防", v: "• <strong>張力型頭痛 (Tension headache)</strong>：<span class='hi'>Acetaminophen (106-2)</span><br>• <strong>叢發性頭痛 (Cluster headache)</strong>：<span class='hi'>100% O₂ 吸入</span><br>• <strong>偏頭痛預防</strong>：<span class='hi'>Propranolol</span>（另可用 Amitriptyline、Valproic acid、Topiramate）" },
        { l: "偏頭痛急性發作：Ergot ＆ Triptans", v: "• <strong>Ergot 麥角類</strong>（收縮血管＋子宮，<span class='hi'>孕婦禁用</span>，可緩解產後出血）：<strong>Ergotamine</strong>、<strong>Ergonovine</strong>（產後止血）、<span class='hi'>Methysergide</span>（特有副作用<span class='hi'>腹膜後纖維化 Retroperitoneal fibrosis</span>）、Bromocriptine、Pergolide<br>• <strong>5-HT1B/1D 致效劑 (-triptan)</strong>：<span class='hi'>Sumatriptan</span>（收縮腦血管，冠心病禁用）" }
      ]
    },
    {
      id: "cns-add-1", sub: "opioids_migraine_addiction",
      title: "成癮性藥物分類 ＆ 酒精／甲醇中毒",
      sci: "THC / GHB / LSD / Varenicline / Ketamine / Cocaine / Acamprosate / Disulfiram / Fomepizole",
      prompt: "中腦邊緣 DA↑、三大作用機轉分類、戒菸與戒酒藥物、甲醇中毒解毒劑",
      fields: [
        { l: "成癮核心路徑 ＆ GPCR 類成癮藥", v: "• 核心機制：活化 <span class='hi'>Mesolimbic 路徑使 DA↑</span><br>• <strong>GPCR 類</strong>：<strong>Opioids</strong> (MOR)、<strong>Cannabinoids</strong> (<span class='hi'>CB1，活性成分 Δ9-THC 107-1</span>)、<strong>GHB</strong> (GABA-B)、<strong>Hallucinogens 致幻劑</strong> (<span class='hi'>5-HT2A</span>：LSD、Mescaline、Psilocybin)" },
        { l: "離子通道類 ＆ 單胺轉運體類成癮藥", v: "• <strong>Ion channel 類</strong>：<strong>Nicotine</strong>（α4β2 / α7；<span class='hi'>戒菸藥 Cytisine / Varenicline</span>）、<span class='hi'>Ketamine</span>（NMDA 阻斷，長期濫用致<span class='hi'>膀胱纖維化</span>）、<strong>PCP</strong>、Hypnotics<br>• <strong>Amine transporter 類</strong>：<span class='hi'>Cocaine</span>（抑 DAT/NET，<span class='hi'>與 Heroin 不具交互依賴 Cross-dependence 106-2</span>）、<strong>Amphetamine</strong>（DAT 逆向轉運，治猝睡／過動）、<strong>MDMA</strong>（抑 SERT）" },
        { l: "酒精相關用藥 ＆ 甲醇中毒", v: "• 酒精代謝：同劑量下<span class='hi'>男性血中濃度低於女性</span>（胃 ADH 較高、體水分較多）<br>• <strong>酒精戒斷症狀</strong>：<span class='hi'>BZD（Diazepam / Chlordiazepoxide）、Clonidine</span><br>• <strong>長期戒酒藥</strong>：<span class='hi'>Acamprosate</span>（調控 Glu/GABA）、<span class='hi'>Naltrexone</span>（降渴求）、<span class='hi'>Disulfiram</span>（抑乙醛去氫酶 ALDH）<br>• <strong>甲醇中毒解毒</strong>：<span class='hi'>IV 乙醇</span>（競爭 ADH）或 <span class='hi'>Fomepizole</span>（直接抑制 ADH）", tx: true }
      ]
    }
  ]
);
