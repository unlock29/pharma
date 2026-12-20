window.registerPharmaUnit(
  {
    id: "gi",
    name: "腸胃科用藥",
    en: "Gastroenterology",
    icon: "🍽️",
    color: "#059669",
    subs: [
      { id: "ulcer", name: "消化性潰瘍用藥", color: "#047857" },
      { id: "motility_emesis", name: "促腸胃蠕動 ＆ 止吐藥", color: "#0D9488" },
      { id: "laxative_diarrhea", name: "瀉劑 ＆ 止瀉劑", color: "#D97706" },
      { id: "ibd_gas", name: "消脹氣 ＆ 發炎性腸病 (IBD)", color: "#7C3AED" }
    ]
  },
  [
    // ==================== 消化性潰瘍 ====================
    {
      id: "gi-ul-1", sub: "ulcer",
      title: "制酸劑 ＆ H2 阻斷劑（消化性潰瘍上）",
      sci: "Mg(OH)2 / Al(OH)3 / CaCO3 / Cimetidine / Ranitidine / Famotidine / Nizatidine",
      prompt: "腹瀉 vs 便祕制酸劑、抑胃酸強度排序、Cimetidine 副作用、唯一不抑 P450 與口服 H2",
      fields: [
        { l: "制酸劑（弱鹼、中和胃酸）", v: "• <span class='hi'>Mg(OH)₂</span>：兼能軟便 → 副作用：<span class='hi'>腹瀉</span>（草莓 MgO 軟糖）<br>• <span class='hi'>Al(OH)₃</span>：兼能止瀉、易吸附其他物質 → 副作用：<span class='hi'>便祕</span><br>• <span class='hi'>CaCO₃</span>：兼做鈣片、易脹氣、腎衰竭病人與飯服用可降高血磷 → <span class='hi'>便祕</span>（屢屢 Al(OH)₃ 蓋 CaCO₃ 上馬桶蓋）<br>• <strong>NaHCO₃</strong>：最少用，易導致<span class='hi'>代謝性鹼中毒</span>" },
        { l: "抑制胃酸分泌強度排序", v: "<span class='hi'>PPI &gt; H2 阻斷 &gt; M1、M3 阻斷</span>" },
        { l: "H2 Receptor Blockers（-tidine）", v: "• <span class='hi'>Cimetidine</span>：<span class='hi'>↓CYP450（交互作用最強）</span>、過 BBB；抗雄性素 → <span class='hi'>男性久服陽萎 (109-1)、男性女乳症</span>、女性溢乳；<span class='hi'>懷孕、哺乳不可用</span><br>• <strong>Ranitidine</strong>：亦抑 CYP450<br>• <strong>Famotidine</strong>：<span class='hi'>效最強</span>、<span class='hi'>不會抑制 CYP450</span><br>• <strong>Nizatidine</strong>：<span class='hi'>可促進胃排空</span>、唯一腎代謝、<span class='hi'>只能口服</span>（生體可用率高）、不可治胃出血" },
        { l: "H2 口訣", v: "• 躲在梯廳(-tidine)不能呵呵(HH→H2)笑<br>• 西門慶(Cime-)逛街抗雄女乳/陽痿；拉住你(Rani-)抑 P450；當髮模(Famo-)效強不影響 P450；哪吒(Niza-)作用短、腎代謝、只能口服", mn: true }
      ]
    },
    {
      id: "gi-ul-2", sub: "ulcer",
      title: "M 阻斷・PPI・PGE1・黏膜保護 ＆ 抗 H. pylori（潰瘍下）",
      sci: "Pirenzepine / Omeprazole / Misoprostol / Sucralfate / Bismuth / Three-drug",
      prompt: "Zollinger-Ellison 首選、預防 NSAID 潰瘍唯一藥、不能與制酸劑併用兩藥",
      fields: [
        { l: "M1/M3 阻斷 ＆ Gastrin-R 阻斷", v: "• <span class='hi'>Propantheline</span>：Block M1 + M3（有抗 M3，可治腹瀉）<br>• <span class='hi'>Pirenzepine</span>：<span class='hi'>專一 block M1（不抗 M3，故不便祕）</span><br>※此類藥亦可解痙，<span class='hi'>不經肝，由腎臟直接排出</span><br>• <strong>Proglumide</strong>：Gastrin-R 阻斷，效果有限、少用" },
        { l: "PPI（Omeprazole / Esomeprazole / Lansoprazole）", v: "首選；<span class='hi'>治 Zollinger-Ellison syndrome（胃泌素瘤）首選</span>；效持久；<span class='hi'>不可逆抑制 H⁺/K⁺ ATPase (106-1)</span>；酸性下作用佳，<span class='hi'>不與制酸劑及其他抗胃酸藥合用</span>（口訣：用 puzzle 拼出 PPI）" },
        { l: "PGE1 Analog — Misoprostol", v: "<span class='hi'>↓胃酸、↑黏膜分泌 → 唯一可預防 NSAID-induced ulcer</span>；副作用：腹瀉、嘔吐、<span class='hi'>促宮縮，孕婦不可用</span>" },
        { l: "增加黏膜保護 ＆ 抗細菌感染 (Three-drug)", v: "• <span class='hi'>Sucralfate</span> (Sacrifice 自己保護胃黏膜)：<span class='hi'>pH &lt; 4 變活性態 → 空腹、三餐及睡前使用，不與制酸劑及抗胃酸藥合用</span>；促 PG 分泌，適合 ICU stress ulcer，無法預防 NSAID ulcer<br>• <strong>Bismuth</strong>：抑 PG、促 mucus/HCO₃⁻ 分泌；副作用：<span class='hi'>黑便</span><br>• <strong>抗 H. pylori 三合一 (Three-drug regimens)</strong>：<span class='hi'>PPI + Amoxicillin</span>（漸取代 Metronidazole）+ <span class='hi'>Clarithromycin</span>（漸取代 Tetracycline）", tx: true }
      ]
    },

    // ==================== 促蠕動 ＆ 止吐 ====================
    {
      id: "gi-me-1", sub: "motility_emesis",
      title: "促腸胃蠕動藥物（Prokinetics）",
      sci: "Metoclopramide / Domperidone / Bethanechol / Cisapride / Tegaserod / Erythromycin",
      prompt: "D2 阻斷過不過 BBB、EPS 與高泌乳素、5-HT4 心律不整、最有效促蠕動藥",
      fields: [
        { l: "D2 阻斷劑（兼止吐）", v: "• <strong>Metoclopramide</strong>：<span class='hi'>促周邊 ACh 釋放、亦為 5-HT4 agonist ＆ 5-HT3 antagonist</span>；過 BBB 作用於 CTZ（化療止吐）；副作用：<span class='hi'>EPS（肌張異常等）、高泌乳血症</span><br>• <strong>Domperidone</strong>：<span class='hi'>較不過 BBB</span>（較無 EPS）" },
        { l: "膽鹼致效 ＆ 5-HT4 Agonist（無止吐效果）", v: "• <strong>Bethanechol</strong>：副作用多，少用<br>• <span class='hi'>5-HT4 agonist — Cisapride / Tegaserod</span>：促周邊 ACh 釋放；<strong>Cisapride</strong> 因<span class='hi'>心律不整已下架</span>；<strong>Tegaserod</strong> 治便祕型腸躁症" },
        { l: "Motilin Agonist — Erythromycin", v: "<span class='hi'>最有效</span>；<span class='hi'>IV 給藥，口服無效</span>" },
        { l: "口訣", v: "• 唯恐(胃排空)傾國傾世(5-HT4)的西施捧心(Cisapride 心律不整)，畫面太勾心(Tegaserod)<br>• Tegaserod 中間有「尬塞 (-gaser-)」→ 治便祕型腸躁症", mn: true }
      ]
    },
    {
      id: "gi-me-2", sub: "motility_emesis",
      title: "止吐藥物總整理（Antiemetics）",
      sci: "Metoclopramide / Ondansetron / Scopolamine / Aprepitant / Dronabinol",
      prompt: "化療止吐首選、動暈首選、NK1 阻斷劑、唯一 CB1 agonist 活性大麻",
      fields: [
        { l: "D2 阻斷 ＆ 5-HT3 阻斷", v: "• <strong>D2 阻斷</strong>：<span class='hi'>Metoclopramide</span>（亦 5-HT4 agonist / 5-HT3 antagonist，過 BBB 作用於 CTZ）、Domperidone、<span class='hi'>Chlorpromazine</span>（治動暈，cf. 精神藥）<br>• <span class='hi'>5-HT3 阻斷 (109-1) — Ondansetron、Tropisetron</span>：<span class='hi'>治化療引起之嘔吐 (107-1)</span>（口訣：吐在床上要洗床 -setron）" },
        { l: "H1 阻斷・抗膽鹼・BZD・類固醇", v: "• <strong>H1 阻斷</strong>：Meclizine、Diphenhydramine、Dimenhydrinate（30 min ~ 1hr 前服用）<br>• <strong>抗膽鹼 (抗 M3) — Scopolamine</strong>：<span class='hi'>治動暈首選（抑制中樞前庭核）</span><br>• <strong>BZD (鎮靜、抗 D+M)</strong>：Lorazepam、Diazepam<br>• <strong>Glucocorticoid</strong>：Dexamethasone、Prednisolone（多合併 5-HT3 antagonists 用；副作用：失眠、高血糖）" },
        { l: "NK1 阻斷 ＆ 活性大麻（CB1 Agonist）", v: "• <span class='hi'>Neurokinin (NK) 阻斷 (108-1)</span>：<strong>Aprepitant、Fosaprepitant</strong>（口訣：Appreciate 你沒讓我吐）<br>• <span class='hi'>活性大麻 Cannabinoid（唯一 agonist @ CB1）</span>：<strong>Dronabinol、Nabilone</strong>（可過 BBB，可能成癮、濫用；口訣：嗨到拿筆弄 nabilone 無人機 drone）" }
      ]
    },

    // ==================== 瀉劑 ＆ 止瀉劑 ====================
    {
      id: "gi-ld-1", sub: "laxative_diarrhea",
      title: "瀉劑總整理（Laxatives）",
      sci: "Psyllium / Docusate / Mineral oil / Lactulose / Mg Salts / Bisacodyl / Castor oil / Lubiprostone",
      prompt: "阻礙 ADEK 吸收、降血氨治肝性腦病變、孕婦禁用蓖麻油、不過 BBB 鴉片拮抗",
      fields: [
        { l: "成形・軟便・潤滑劑", v: "• <strong>糞便成形劑</strong>：Psyllium (車前子)、Methylcellulose（吸水脹大促蠕動，常用安全；脹氣，<span class='hi'>需多喝水避免阻塞</span>）<br>• <strong>軟便劑</strong>：<span class='hi'>Glycerin suppository</span>（只可直腸給藥）、Docusate（口服/直腸；介面活性促水脂混合）<br>• <strong>潤滑劑 — Mineral oil</strong>：阻礙水分吸收；副作用：<span class='hi'>抑制脂溶性維生素 ADEK</span>" },
        { l: "滲透壓瀉劑", v: "• <strong>PEG、Sorbitol (山梨糖醇)</strong>：高滲使水往腸道（分娩前可用）<br>• <span class='hi'>Lactulose (乳果糖)</span>：被細菌代謝為 lactic acid 將 NH₃ 轉水溶性氨利排泄 → <span class='hi'>改善肝性腦病變 (portal systemic encephalopathy)</span><br>• <span class='hi'>鎂鹽</span>（Mg(OH)₂、MgSO₄、Mg citrate、Milk of magnesia）：老人/腎弱/心衰/糖尿病不用（易腎毒性、高血鎂、水瀉）；<span class='hi'>效快(水瀉)→不可睡前用</span>" },
        { l: "刺激性瀉劑 ＆ 蠕動劑", v: "• <strong>刺激性瀉劑</strong>：<strong>Bisacodyl</strong>、<span class='hi'>Castor oil</span>（在小腸分解為 ricinoleic acid，促宮縮，<span class='hi'>孕婦禁用</span>）、<strong>Cascara sagrada</strong>（口訣：必殺 Bisa- 卡司 Castor/Cascara 都是孤獨 Aloe，水拿 Senna 起只需單手 Danthron）<br>• <strong>蠕動劑</strong>：Opioid 阻抗（<strong>Methylnaltrexone、Alvimopan</strong>，<span class='hi'>無法過 BBB，不影響止痛</span>）；5-HT4 agonist（Tegaserod、Prucalopride）；Cl⁻ channel activator（<strong>Lubiprostone</strong>）" }
      ]
    },
    {
      id: "gi-ld-2", sub: "laxative_diarrhea",
      title: "止瀉劑總整理（Antidiarrheals）",
      sci: "Kaolin-Pectin / Loperamide / Diphenoxylate / Dicyclomine / Cholestyramine / Bismuth / Octreotide",
      prompt: "不過 BBB 鴉片致效劑禁忌、感染性腹瀉可用藥、內分泌腹瀉用藥",
      fields: [
        { l: "吸附劑 ＆ 減少蠕動（Opioid / M3 / 樹脂）", v: "• <strong>吸附劑 — Kaolin-Pectin</strong>：<span class='hi'>吸附細菌、毒素</span>，吸水性強降糞便流動性<br>• <span class='hi'>Opioid agonist — Loperamide、Diphenoxylate</span>（透過 μ, δ 抑副交感 ACh，不可止痛）：效強、<span class='hi'>不過 BBB 不成癮</span>；<span class='hi'>不可用於腸侵入性細菌腹瀉、不可用於小孩</span>（口訣：落魄流氓 loper- 大份吸 diphenxy- 鴉片）<br>• <strong>M3 阻斷</strong>：Dicyclomine<br>• <strong>膽汁結合樹脂 (亦降膽固醇)</strong>：Cholestyramine、Colestipol" },
        { l: "其他止瀉劑（感染性 / 內分泌腹瀉）", v: "• <strong>Bismuth</strong>：抑 PG、Cl⁻ 分泌，增黏液/HCO₃⁻，抗菌 → <span class='hi'>可用於感染性腹瀉</span><br>• <strong>Somatostatin (SST) / Octreotide</strong>：抑 Gastrin 等分泌，緩解<span class='hi'>內分泌（糖尿病、化療後）造成之腹瀉</span>（Octreotide 效較長，亦治肢端肥大、endocrine tumor、胃食道靜脈曲張）" }
      ]
    },

    // ==================== 消脹氣 ＆ IBD ====================
    {
      id: "gi-ibd-1", sub: "ibd_gas",
      title: "消脹氣 ＆ 發炎性腸病 (IBD) 用藥",
      sci: "Simethicone / Sulfasalazine / Balsalazide / Olsalazine / Prednisone / 6-MP / Infliximab",
      prompt: "5-ASA 前驅藥與機轉、Aspirin 過敏/腎炎禁忌、對 UC 效果不佳之 Anti-TNF",
      fields: [
        { l: "消脹氣", v: "<strong>Simethicone</strong>（口訣：消滅氣空）" },
        { l: "IBD 一線：5-ASA（5-aminosalicylic acid / Pentasa）", v: "• <strong>Sulfasalazine</strong>＝<span class='hi'>5-ASA + Sulfapyridine（Sulfapyridine 僅防被代謝，本身無藥效）</span>；同類：<strong>Balsalazide、Olsalazine</strong>（與其他 Azo 類合成較穩定化合物）<br>• <strong>機轉</strong>：抑 COX、抑 NF-κB 活性、清除活性氧化物、抑 NK cell / Mucosal lymphocytes / macrophage<br>• <strong>禁忌</strong>：<span class='hi'>對 Aspirin 過敏不可用、腎炎不可用</span>" },
        { l: "IBD 其他用藥（類固醇 / 免疫抑制 / Anti-TNF）", v: "• <span class='hi'>Glucocorticoid</span>：<span class='hi'>Prednisone</span><br>• <strong>免疫抑制劑</strong>：<span class='hi'>Azathioprine</span>、6-MP<br>• <strong>Anti-TNF</strong>：<span class='hi'>Infliximab</span>（<span class='hi'>對 UC 效果不佳</span>）、Adalimumab、Certolizumab", tx: true }
      ]
    }
  ]
);
