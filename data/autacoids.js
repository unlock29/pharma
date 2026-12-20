window.registerPharmaUnit(
  {
    id: "autacoids",
    name: "自泌素",
    en: "Autacoids (Histamine / 5-HT / Eicosanoids)",
    icon: "🧪",
    color: "#9333EA",
    subs: [
      { id: "histamine", name: "① Histamine 與抗組織胺", color: "#7C3AED" },
      { id: "serotonin", name: "② Serotonin (5-HT) 藥物", color: "#2563EB" },
      { id: "eicosanoid", name: "③ Eicosanoids（前列腺素/白三烯）", color: "#DC2626" }
    ]
  },
  [
    {
      id: "aut-h-1", sub: "histamine",
      title: "① Histamine 受體・H3 藥物・一二代 Anti-H1 ＆ Anti-H2",
      sci: "Tiprolisant / 1st & 2nd Gen Anti-H1 / Anti-H2",
      prompt: "H1~H4 G蛋白、猝睡症 H3 藥、一代鎮靜/抗膽鹼/EPS/增食慾 vs 二代心律不整",
      fields: [
        { l: "Histamine 受體（H1~H4）＆ H3 藥物", v: "• <strong>H1 (Gq)</strong>：支氣管/腸胃收縮、血管舒張(<span class='hi'>血壓下降</span>)、腺體分泌、痛＆癢<br>• <strong>H2 (Gs)</strong>：胃壁細胞胃酸分泌、心臟<span class='hi'>心跳加快</span><br>• <strong>H3 (Gi)</strong>：神經末梢調節傳導物質｜<strong>H4 (Gi)</strong>：嗜酸性球、中性球、CD4 T cell<br>• <span class='hi'>Tiprolisant (=Pitolisant) (109-2)</span>：減少嗜睡病人睡意 → <span class='hi'>治猝睡症 (cf. Modafinil)</span>、改善睡眠呼吸中止症白天精神" },
        { l: "第一代 Anti-H1（治過敏、動暈；有鎮靜＋抗膽鹼）", v: "• 鎮靜（治動暈/助眠/孕吐，禁併 BZD/酒精，多抑食慾）；抗膽鹼（Atropine-like、抗帕金森，青光眼/BPH/心臟病禁用）<br>• <span class='hi'>Diphenhydramine</span>（止癢軟膏、<span class='hi'>緩解藥物引起 EPS</span>）、<strong>Diclegis®</strong>（懷孕噁心嘔吐）、Dimenhydrinate、Carbinoxamine、Doxylamine、Hydroxyzine、Cyclizine、Meclizine、Brompheniramine、Chlorpheniramine (斯斯 OTC)<br>• <span class='hi'>Promethazine</span>：阻斷 α-R → <span class='hi'>姿態性低血壓</span><br>• <span class='hi'>Cyproheptadine</span>：抗 5-HT2c → <span class='hi'>增進食慾</span>（例外！）" },
        { l: "第二代 Anti-H1（無鎮靜、不可治動暈）＆ Anti-H2", v: "• <strong>二代 Anti-H1</strong>：Fexofenadine、Loratadine、Cetirizine；<span class='hi'>Terfenadine、Astemizole（不可併 CYP3A4 inhibitor，阻斷 K⁺ 通道致心律不整）</span>（口訣：他叮 -tadine、那叮 -nadine、離心 -rizine）<br>• <strong>Anti-H2</strong>：Cimetidine (抑 P450、抗雄女乳/陽痿)、Ranitidine、Nizatidine (腎代謝口服 100%)、Famotidine (最強效)" }
      ]
    },
    {
      id: "aut-5ht-1", sub: "serotonin",
      title: "② Serotonin（5-HT1A / 1D / 2 / 3 / 4）藥物總整理",
      sci: "Buspirone / Sumatriptan / Ketanserin / Cyproheptadine / -setron / Cisapride",
      prompt: "抗焦慮、偏頭痛與冠狀動脈痙攣、類癌/減肥、化療止吐、促蠕動與 QT 延長",
      fields: [
        { l: "5-HT1A (Gi) ＆ 5-HT1D (Gi)", v: "• <span class='hi'>Buspirone (108-2)</span>：5-HT1A 部分致效劑 → 抗焦慮(作用慢)、PMS<br>• <span class='hi'>Sumatriptan</span>：5-HT1D 致效劑 → <span class='hi'>治急性偏頭痛、集束型頭痛 (108-1)</span>；副作用：<span class='hi'>冠狀動脈痙攣</span>" },
        { l: "5-HT2 (Gq → ↑IP3，血小板聚集、血管/腸道收縮)", v: "• <strong>Ketanserin</strong> (阻 5-HT1C/2/α1 → 高血壓/血管痙攣)、<strong>Ritanserin</strong> (↓TXA2)、<strong>Trazodone</strong> (抗憂鬱)、<strong>Clozapine / Risperidone</strong> (二代抗精神病)<br>• <span class='hi'>Cyproheptadine</span> (阻 5-HT2) → <span class='hi'>血清素症候群（類癌）</span><br>• <span class='hi'>Dexfenfluramine</span> (5-HT2C agonist，抑食慾減重，<span class='hi'>心臟毒性</span>)、<strong>Lorcaserin</strong> (5-HT2 agonist，Low 卡減肥)" },
        { l: "5-HT3 (離子通道) ＆ 5-HT4 (Gs → ↑cAMP)", v: "• <strong>5-HT3 拮抗劑 (-setron)</strong>：化療止吐藥（作用迷走神經 Chemoreceptor reflex）<br>• <strong>5-HT4 致效劑</strong>（促 ACh 釋出）：<strong>Cisapride</strong> (治 GERD/胃輕癱，QT 延長)、<strong>Tegaserod</strong> (便祕型 IBS)、<span class='hi'>Metoclopramide (Primperan 107-2)</span>（蠕動：5-HT4 致效；止吐：D2 拮抗；治胃輕癱）" }
      ]
    },
    {
      id: "aut-ei-1", sub: "eicosanoid",
      title: "③ Eicosanoids：前列腺素・TXA2・Leukotrienes 總整理",
      sci: "Misoprostol / Alprostadil / Dinoprostone / Latanoprost / Epoprostenol / Selexipag",
      prompt: "血管舒張 vs 收縮、維持動脈導管、青光眼、肺動脈高壓、墮胎四藥與平滑肌統整",
      fields: [
        { l: "PGE1 ＆ PGE2（血管舒張、護胃黏膜）", v: "• <strong>PGE1 — <span class='hi'>Misoprostol</span></strong>：①宮縮→墮胎(併 RU486)＋<span class='hi'>預防產後大出血</span> ②↓胃酸↑黏膜→治 NSAID 潰瘍(孕婦禁)<br>• <strong>PGE1 — <span class='hi'>Alprostadil</span></strong>：①<span class='hi'>維持動脈導管開放</span>(新生兒心臟手術準備) ②治不舉<br>• <strong>PGE2 — Dinoprostone</strong>：引產、治 NSAID 潰瘍｜*Acetaminophen 抑 PGE2 退燒" },
        { l: "PGF2α（血管收縮、水樣液排出）＆ PGI2（舒張、抑血小板）", v: "• <strong>PGF2α</strong>：<span class='hi'>Carboprost</span>（引產＋預防產後大出血）；<span class='hi'>Latanoprost、Bimatoprost (109-2)、Travoprost、Unoprostone</span>（降眼壓→<span class='hi'>治青光眼</span>拉大隅角）<br>• <strong>PGI2</strong>：<span class='hi'>Epoprostenol、Treprostinil、Iloprost、Selexipag (109-2)</span> → 抑血小板凝集、血管擴張，防血栓與<span class='hi'>原發性肺動脈高壓 (108-1)</span>" },
        { l: "TXA2 ＆ Leukotrienes（LTB4 / LTC4 / LTD4）", v: "• <strong>TXA2 (收縮、血小板凝集)</strong>：*Aspirin、<strong>Dazoxiben</strong> (TXA2 synthase inhibitor) 抗血栓<br>• <strong>LTB4</strong>：強力化學趨化劑吸引嗜中性球（Neutrophil/Eosinophil 分泌）<br>• <strong>LTC4/LTD4 (收縮)</strong>：支氣管收縮（比 histamine 強；Macrophage 分泌）" },
        { l: "必背統整與口訣", v: "• <strong>舒張血管＋護胃</strong>：PGE1、PGE2、PGI2（IE 瀏覽器用起來舒服不會痠）<br>• <strong>子宮收縮</strong>：PGF2、PGE2（遠東航空 FarEastern）；<strong>墮胎四藥</strong>：Misoprostol、Dinoprostone、Carboprost、Mifepristone<br>• <strong>支氣管擴張</strong>：PGI2、PGE2｜<strong>支氣管收縮</strong>：TXA2、PGF2α、LTC4/D4｜<strong>促凝</strong> TXA2(COX-1) vs <strong>抗凝</strong> PGI2(COX-2)<br>• PGI2 口訣：姨婆(Epo-)在百貨一樓(Ilo-) select(Selexipag) 包包，櫃姐吹捧(Trepro-)她不是廢物(肺動脈高壓)", mn: true }
      ]
    }
  ]
);
