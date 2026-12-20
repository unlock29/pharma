window.registerPharmaUnit(
  {
    id: "pulmonary",
    name: "胸腔科用藥",
    en: "Pulmonary & Asthma / COPD",
    icon: "🫁",
    color: "#0284C7",
    subs: [
      { id: "asthma_bd", name: "抗氣喘：氣管擴張劑", color: "#0369A1" },
      { id: "asthma_ai", name: "抗氣喘：抗發炎與其他", color: "#0284C7" },
      { id: "copd", name: "抗 COPD 用藥原則", color: "#0F766E" }
    ]
  },
  [
    {
      id: "pul-bd-1", sub: "asthma_bd",
      title: "氣管擴張劑：β2 Agonists・抗膽鹼藥・Methylxanthine",
      sci: "Albuterol / Salmeterol / Formoterol / Ipratropium / Tiotropium / Theophylline",
      prompt: "短效 vs 長效 β2、COPD 長期首選抗膽鹼、Theophylline 三機轉與中毒解藥",
      fields: [
        { l: "β2 Agonist（一線，促 AC → cAMP↑）", v: "• <strong>短效</strong>：<span class='hi'>Albuterol</span>（最常用）、Salbutamol、Terbutaline、Fenoterol、Metaproterol；<span class='hi'>Procaterol</span>（<span class='hi'>口服</span>，易心悸/手抖等全身中樞副作用）<br>• <strong>長效（長期控制，常併類固醇）</strong>：<span class='hi'>Salmeterol (長 106-2)、Formoterol (更長)</span>（吸入型，副作用較低）" },
        { l: "抗膽鹼藥（減少外分泌、放鬆平滑肌）", v: "• <span class='hi'>Ipratropium (短效)、Tiotropium (長效)</span><br>• <span class='hi'>吸入型</span>，作用較慢，急性期常與 β2 致效劑合用；<span class='hi'>多用於 COPD（適合長期慢性使用）</span>" },
        { l: "Methylxanthine（咖啡因）— Theophylline (107-2) / Aminophylline", v: "• 機轉：抑制 <span class='hi'>PDE (cAMP↑)</span>、阻斷 <span class='hi'>Adenosine-1 receptor</span>、Histone deacetylation（抗發炎）<br>• 特點：作用廣、TI 小需監測（<span class='hi'>中毒時 β-blocker 解</span>）<br>• 副作用：<span class='hi'>失眠、心悸、顫抖、利尿、胃酸↑、噁心</span>" },
        { l: "口訣", v: "• 短效：阿布(Albu-)牌渦輪(Terbut-)很 terrible(-terol)｜長效：鮭魚(Salme-)配佛蒙特(Formoterol)咖哩很久了<br>• Theophylline：名次誰要分你，想拚第一(抑 PDE)，不屑甘(抑 Adenosine)於第二名；阿明分你(Aminophylline)", mn: true }
      ]
    },
    {
      id: "pul-ai-1", sub: "asthma_ai",
      title: "抗氣喘：類固醇・Leukotriene 抑制・肥大細胞穩定・Anti-IgE",
      sci: "Ciclesonide / Budesonide / Zileuton / Montelukast / Cromolyn / Omalizumab",
      prompt: "口咽念珠菌漱口、Aspirin 氣喘用藥、阻斷 Ca2+ 預防氣喘、Anti-IgE",
      fields: [
        { l: "Corticosteroids（一線抗發炎，吸入為主，急診 IV）", v: "• <strong>Ciclesonide</strong>：需支氣管平滑肌 esterase 活化（作用專一）<br>• <strong>Budesonide、Flunisolide</strong>：代謝物無活性（副作用較少）<br>• <strong>Methylprednisolone</strong>：唯一靜脈注射（全身性）<br>• 其他：Beclomethasone、Fluticasone、Mometasone、Triamcinolone<br>• 常與 β2 agonist 併用；副作用：① 殘留口咽易感染（<span class='hi'>漱口防鵝口瘡/念珠菌</span>）② 沙啞" },
        { l: "Leukotriene Pathway Inhibitor（口服，適用小孩，常用於 Aspirin-induced asthma）", v: "• <span class='hi'>Zileuton</span>：<span class='hi'>抑制 5-Lipoxygenase (LOX)</span>，有肝毒性現少用（宰 leukotriene 產）<br>• <span class='hi'>Zafirlukast、Montelukast</span>：<span class='hi'>Leukotriene-R (CysLT1) antagonist</span>（-lukast 卡死 receptor）" },
        { l: "穩定 Mast Cell ＆ Anti-IgE", v: "• <span class='hi'>Cromolyn (Cromoglycate)、Nedocromil</span>：阻斷 <span class='hi'>Ca²⁺ 進入肺部 mast cell → ↓degranulation (109-2)</span>；<span class='hi'>預防氣喘（無擴張作用，急性無效）</span>、過敏性鼻炎/結膜炎 (108-2)、運動誘導氣管痙攣；副作用：咳嗽<br>• <span class='hi'>Omalizumab</span>：Anti-IgE 單株抗體，依 IgE 濃度與體重調量，可能過敏，亦可治鼻炎（噢！螞蟻 O-ma-IgE）" }
      ]
    },
    {
      id: "pul-copd-1", sub: "copd",
      title: "抗 COPD 用藥原則",
      sci: "COPD Management Pharmacotherapy",
      prompt: "COPD 首選兩大類、為何不用抗 Leukotriene、止咳劑與流感疫苗重點",
      fields: [
        { l: "氣管擴張劑（主要治療）", v: "• <span class='hi'>β2 致效劑（首選）、抗膽鹼藥（首選）</span><br>• Methylxanthine（Theophylline）：急用可增強骨骼肌（橫膈）力量<br>• 合併不同機轉可增加氣管擴張程度並降低副作用", tx: true },
        { l: "抗發炎（與氣喘的差別！）", v: "• Glucocorticoid：視病情需要<br>• <span class='hi'>抗 Leukotriene 藥物效果不夠強，故不用於 COPD</span>" },
        { l: "其他輔助治療與禁忌", v: "• 抗生素：防止感染｜化痰劑：黏稠性痰液時用<br>• <span class='hi'>止咳劑：禁規律使用於穩定患者</span>｜呼吸興奮劑：不建議規律使用<br>• <strong>流感疫苗</strong>：可降低 50% 患者罹患嚴重疾病及死亡" }
      ]
    }
  ]
);
