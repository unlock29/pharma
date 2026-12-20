window.registerPharmaUnit(
  {
    id: "toxicology",
    name: "毒物學",
    en: "Toxicology & Antidotes",
    icon: "☠️",
    color: "#B91C1C",
    subs: [
      { id: "antidotes", name: "解毒劑整理", color: "#B91C1C" },
      { id: "chelators", name: "螯合劑與重金屬", color: "#D97706" },
      { id: "pesticides_gases", name: "殺蟲劑與毒性氣體", color: "#475569" }
    ]
  },
  [
    // ==================== 解毒劑整理 ====================
    {
      id: "tox-ant-1", sub: "antidotes",
      title: "臨床解毒劑（上）：自律神經・CNS・肌鬆・止痛",
      sci: "Glucagon / Esmolol / Flumazenil / Acetylcysteine / Atropine / Pralidoxime / Naloxone",
      prompt: "β-blocker vs 茶鹼解毒、BZD/鴉片/乙醯胺酚、有機磷 vs 抗膽鹼、Sugammadex、TCA 解毒",
      fields: [
        { l: "交感／心率相關中毒", v: "• <span class='hi'>β-blocker 中毒（心搏過緩）</span> → <span class='hi'>Glucagon（Gs → cAMP↑）</span><br>• <strong>茶鹼 (Theophylline) 中毒（心搏過速）</strong>、anti-PDE 類藥物（Caffeine、Metaproterenol、Milrinone）中毒 → <span class='hi'>Esmolol（β-blocker → cAMP↓）</span>" },
        { l: "CNS・止痛・鎮靜類中毒與戒斷", v: "• <strong>Opioid／酒精戒斷症狀</strong> → <span class='hi'>Clonidine</span>、鎮靜藥物 <span class='hi'>Benzodiazepine (BZD)</span><br>• <strong>BZD 中毒</strong> → <span class='hi'>Flumazenil</span>（GABA-A 受體 antagonist）<br>• <strong>Acetaminophen 中毒（肝毒性）</strong> → <span class='hi'>Acetylcysteine</span><br>• <span class='hi'>Morphine 中毒 (107-2)</span> → <span class='hi'>Naloxone（注射）</span><br>• <strong>Tricyclic antidepressant (TCA) 中毒（quinidine-like effect）</strong> → <span class='hi'>Sodium bicarbonate（補充鈉離子）</span>" },
        { l: "膽鹼類 ＆ 神經肌肉阻斷劑中毒", v: "• <strong>Anticholinesterase 中毒（有機磷、Carbamate）</strong> → <span class='hi'>Atropine</span><br>• <strong>有機磷中毒</strong> → <span class='hi'>Pralidoxime (2-PAM)</span><br>• <strong>Anticholinergic agent 中毒、非去極化神經肌肉阻斷劑中毒</strong>（<span class='hi'>Mivacurium、Succinylcholine 不可用</span>）→ <span class='hi'>Physostigmine（可進中樞）</span><br>• <strong>Steroid 結構肌肉鬆弛劑（Rocuronium ＆ Vecuronium）</strong> → <span class='hi'>Sugammadex</span><br>• <strong>Tubocurarine 中毒</strong> → <span class='hi'>Neostigmine</span>" }
      ]
    },
    {
      id: "tox-ant-2", sub: "antidotes",
      title: "臨床解毒劑（下）：氣體・凝血・MetHb・離子・醇類・MTX",
      sci: "Hydroxycobalamin / Protamine / Methylene blue / Calcium / Fomepizole / Leucovorin",
      prompt: "氰化物三藥、變性血紅素症、CCB 與氟化物、Digoxin 禁 Quinidine、甲醇/乙二醇、MTX",
      fields: [
        { l: "氣體・血液・凝血相關中毒", v: "• <strong>Cyanide（氰化物）中毒</strong> → <span class='hi'>Nitrite、Sodium thiosulfate、Hydroxycobalamin</span><br>• <strong>一氧化碳 (CO) 中毒</strong> → <span class='hi'>Oxygen</span><br>• <strong>Heparin 過量</strong> → <span class='hi'>Protamine sulfate</span><br>• <strong>Oxidizing agents（nitrogen oxides 心衰/心絞痛/癌症用藥）致變性血紅素症 (Methemoglobinemia)</strong> → <span class='hi'>Methylene blue（將 Fe³⁺ 還原成 Fe²⁺）</span>" },
        { l: "離子・強心劑・醇類・葉酸・碘", v: "• <strong>CCB 中毒 / 氟化物中毒</strong>（低血鈣、低血鎂、骨硬化因 Fluoride 促 OB）→ <span class='hi'>鈣 (Calcium)</span><br>• <strong>Digoxin 中毒（<span class='hi'>禁用 Quinidine</span>）</strong> → <span class='hi'>Lidocaine 等抗心律不整藥、Digoxin 抗體</span><br>• <strong>甲醇中毒（抑毒性代謝物產生）、乙二醇 (Ethylene glycol) 中毒</strong> → <span class='hi'>乙醇 (108-2)、Fomepizole（ADH inhibitor）</span>（皆可抑制 ADH 減少生成毒性代謝物）<br>• <strong>Methotrexate 造成之葉酸缺乏</strong> → <span class='hi'>Leucovorin（葉酸活化物）</span><br>• <strong>碘中毒</strong> → <span class='hi'>澱粉</span>", tx: true }
      ]
    },

    // ==================== 螯合劑與重金屬 ====================
    {
      id: "tox-che-1", sub: "chelators",
      title: "重金屬螯合劑總整理 ＆ 必背口訣",
      sci: "Deferoxamine / Dimercaprol (BAL) / Succimer (DMSA) / EDTA / Penicillamine / Unithiol / Prussian blue",
      prompt: "鐵/砷鉛汞/銅/銫鉈各自對應螯合劑、給藥途徑、特有副作用與記憶口訣",
      fields: [
        { l: "鐵螯合劑（Defer-）", v: "• <span class='hi'>Deferoxamine（注射）</span>：針對鐵；副作用：<span class='hi'>快速注射低血壓</span><br>• <strong>Deferiprone（口服，降心臟的鐵）</strong>、<strong>Deferasirox（口服，降肝臟的鐵）</strong>：副作用 GI disturbance、skin rash<br>• 口訣：不一樣的鐵 (defer) 打針會喊 amine" },
        { l: "砷・鉛・汞 ＆ 鉛首選 EDTA", v: "• <span class='hi'>Dimercaprol (BAL)（注射，急性）(106-2)</span>：針對<span class='hi'>砷、鉛、汞</span>（① 避免/逆轉砷對酶抑制 ② 加速砷排出）；副作用：<span class='hi'>高血壓</span><br>• <span class='hi'>Succimer (DMSA)（口服/IV，急/慢性皆可）</span>（= meso 2,3-dimercaptosuccinic acid）：針對<span class='hi'>砷、鉛、汞</span>；副作用：紅疹、腸胃刺激<br>  — 口訣：我先生(砷)夠(汞)錢(鉛)買 sushi(succi-) 和 diamond(dimer-)，看到 diamond 太興奮→高血壓，吃了 sushi→過敏＋瀉肚子<br>• <strong>EDTA（注射）</strong>：針對<span class='hi'>鉛（首選）</span>、鋅、錳；副作用：<span class='hi'>腎毒性</span>（口訣：牽(鉛)著 ET）" },
        { l: "銅・多種金屬・銫鉈", v: "• <span class='hi'>Penicillamine (D-dimethylcysteine)（口服）(108-2)(109-2)</span>：針對<span class='hi'>銅（威爾森氏症 107-1）</span>、鉛、汞；副作用：自體免疫疾病、過敏、腎毒性（口訣：相同/銅）<br>• <span class='hi'>Unithiol (DMPS)（口服/注射）(109-1)</span>：針對<span class='hi'>多種金屬</span>；副作用：不可打太快會<span class='hi'>低血壓</span>（口訣：特殊的厲害 unique 又多用途）<br>• <span class='hi'>Prussian blue (108-1)</span>：針對<span class='hi'>銫、鉈（單價金屬離子）</span>；副作用：便秘（口訣：他(鉈)是普魯士男很色(銫)）", tx: true }
      ]
    },
    {
      id: "tox-che-2", sub: "chelators",
      title: "三大重金屬中毒：砷 (Arsenic)・鉛 (Lead)・汞 (Mercury)",
      sci: "Arsenic (As2O3 / Lewisite) / Lead / Mercury",
      prompt: "烏腳病與 -SH 基、鉛在軟組織 vs 骨頭半衰期與兒童貧血、元素/有機/無機汞差異",
      fields: [
        { l: "砷 (Arsenic)：砒霜 As₂O₃、Lewisite", v: "• <strong>急性</strong>：急性腸胃炎＋低血壓＋代謝性酸中毒<br>• <strong>慢性</strong>：<span class='hi'>烏腳病（末端血管硬化缺血→截肢）</span>；砷會嵌入角質化組織中的 <span class='hi'>-SH</span>，影響頭髮、皮膚、指甲<br>• <strong>治療</strong>：遠離暴露、<span class='hi'>Folate（提供 -CH₃ 行 methylation）</span>、螯合劑 <span class='hi'>Dimercaprol (BAL 注射急性) / Succimer (口服急慢性皆可)</span>" },
        { l: "鉛 (Lead)", v: "• <strong>半衰期</strong>：軟組織 1~2 個月；<span class='hi'>骨頭 20~30 年</span><br>• <strong>症狀</strong>：男生精子異常；女生死胎/流產；小孩易吸收影響<span class='hi'>神經認知功能、IQ 下降、學習障礙</span>；抑制 heme 合成致<span class='hi'>貧血 (Anemia)</span><br>• <strong>治療</strong>：① 無機鉛：遠離暴露＋螯合劑＋支持療法 ② <span class='hi'>有機鉛（易進 CNS）</span>：皮膚除污 (Decontaminate skin)＋<span class='hi'>抗痙攣藥 (Anticonvulsant)</span>" },
        { l: "汞 (Mercury)", v: "• <strong>元素汞 (Element, inhale)</strong>：CNS、Tremor、肺炎、肺水腫、<span class='hi'>牙齦炎 (Gingivostomatitis)</span><br>• <strong>有機汞 (Methyl-Hg)</strong>：脂溶影響 <span class='hi'>CNS</span>，穿過胎盤<span class='hi'>易畸胎</span><br>• <strong>無機汞</strong>：腸胃炎、<span class='hi'>腎功能不全</span><br>• <strong>治療</strong>：支持性療法＋螯合劑（<span class='hi'>Unithiol、Succimer</span>）" }
      ]
    },

    // ==================== 殺蟲劑與毒性氣體 ====================
    {
      id: "tox-pes-1", sub: "pesticides_gases",
      title: "殺蟲劑中毒（有機氯・有機磷・氨基甲酸鹽類）",
      sci: "DDT / Sarin / Parathion / Echothiophate / Carbaryl",
      prompt: "DDT 干擾 Na+ 去活化、有機磷不可逆磷酸化＋PAM 早期用、氨基甲酸鹽不可用 PAM",
      fields: [
        { l: "有機氯殺蟲劑（DDT）", v: "• 機制：<span class='hi'>干擾鈉通道的去活化</span> → CNS stimulation（痙攣）<br>• 治療：症狀治療 — <span class='hi'>抗癲癇藥</span>" },
        { l: "有機磷殺蟲劑（Sarin 沙林、Parathion 巴拉松、Echothiophate）", v: "• 機制：<span class='hi'>磷酸化 AChE（不可逆抑制）</span> → 副交感過度活化、<span class='hi'>Delayed neurotoxic</span><br>• 治療：① <span class='hi'>Atropine（三級胺，抗 M，具中樞作用）</span> ② <span class='hi'>Pralidoxime / PAM</span>（與 AChE 競爭磷酸根、無中樞作用，<span class='hi'>注意要在早期 aging 前給藥</span>）", tx: true },
        { l: "氨基甲酸鹽類殺蟲劑（加保利 Carbaryl、Neostigmine、Physostigmine）", v: "• 機制：<span class='hi'>甲胺醯化 AChE（可逆性抑制）</span><br>• 治療：① <span class='hi'>Atropine</span>（Muscarinic antagonist） ② <span class='hi'>不能用 PAM 解毒！</span>" }
      ]
    },
    {
      id: "tox-gas-1", sub: "pesticides_gases",
      title: "毒性氣體中毒（CO・SO₂・NO₂・碳氫化合物・氰化物）",
      sci: "CO / SO2 / NO2 / Hydrocarbons / Cyanide (HCN, NaCN, KCN)",
      prompt: "大多無解毒劑採症狀治療；氣喘對 SO2 敏感、NO2 棕色肺水腫、芳香族白血病、氰化物解毒",
      fields: [
        { l: "一氧化碳 (CO)・二氧化硫 (SO₂)・二氧化氮 (NO₂)", v: "• <strong>一氧化碳</strong>：無色無臭無味無刺激性、缺氧（腦、心、腎尤其敏感）→ <span class='hi'>給氧（100% O₂ 或高壓氧）</span><br>• <strong>二氧化硫</strong>：刺激性氣體（含硫煤/石油燃燒），針對上呼吸道促副交感→<span class='hi'>支氣管強力收縮（氣喘病人更敏感）</span> → 給氧＋支氣管舒張劑（① β2 agonist ② Theophylline 後線 ③ 抗 M）<br>• <strong>二氧化氮</strong>：<span class='hi'>棕色</span>刺激性氣體（交通廢氣）→ <span class='hi'>肺水腫、ARDS</span> → 肺水腫給利尿劑、呼吸機、給氧" },
        { l: "碳氫化合物（揮發性、高脂溶可穿 BBB）", v: "• <strong>鹵素類</strong>（有機溶劑、去污劑、清潔劑）：CNS depression、肝/腎/心毒性 → 無特效藥，支持性療法<br>• <strong>芳香族</strong>（汽油成分，如苯）：<span class='hi'>骨髓抑制—白血病</span>；<span class='hi'>甲苯、二甲苯</span>骨髓毒性較低可作替代劑（但仍有 CNS 毒性）" },
        { l: "氰化物（HCN 氣體 / NaCN, KCN 固體）", v: "• 機制：<span class='hi'>結合粒線體 Complex IV 的三價鐵 (Fe³⁺) → 抑制 ATP 製造</span> → 無氧代謝、缺氧（尤腦與心臟）<br>• 處置：給氧（<span class='hi'>不可口對口人工呼吸</span>）<br>• 特定解毒劑：① 舊：<span class='hi'>Amyl nitrite + Sodium nitrite + Sodium thiosulfate</span> ② 現在首選：<span class='hi'>Hydroxycobalamin → 形成無毒 Cyanocobalamin (Vit B12)</span>", tx: true }
      ]
    }
  ]
);
