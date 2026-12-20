window.registerPharmaUnit(
  {
    id: "infectious",
    name: "感染科用藥",
    en: "Infectious Diseases",
    icon: "🦠",
    color: "#0F766E",
    subs: [
      { id: "overview", name: "總論與必考統整", color: "#334155" },
      { id: "cellwall", name: "① 抑制細胞壁", color: "#6D28D9" },
      { id: "protein", name: "② 抑制蛋白質合成", color: "#1D4ED8" },
      { id: "folate_dna", name: "③ 抗葉酸 ＆ ④ 抑制核酸", color: "#C2410C" },
      { id: "tb_leprosy", name: "⑤ 抗結核 ＆ 抗痲瘋", color: "#B45309" },
      { id: "antifungal", name: "⑥ 抗黴菌藥", color: "#BE123C" },
      { id: "antiviral", name: "⑦ 抗病毒藥", color: "#047857" },
      { id: "antiparasitic", name: "⑧ 抗蟲藥", color: "#0F766E" }
    ]
  },
  [
    // ==================== 總論與必考統整 ====================
    {
      id: "inf-ov-1", sub: "overview",
      title: "殺菌型 vs 抑菌型抗生素比較",
      sci: "Bactericidal vs Bacteriostatic",
      prompt: "MBC vs MIC、可逆性、各作用機轉分別屬於殺菌型還是抑菌型？",
      fields: [
        { l: "定義與最低濃度", v: "<strong>殺菌型</strong>：殺死細菌；<span class='hi'>MBC</span> (minimum bactericidal concentration，殺死 99.9% 細菌)<br><strong>抑菌型</strong>：抑制細菌生長；<span class='hi'>MIC</span> (minimum inhibitory concentration，使細菌數量保持相同)" },
        { l: "活力・免疫・可逆性", v: "<strong>殺菌型</strong>：細菌會死亡、對免疫活化無影響、不可逆<br><strong>抑菌型</strong>：細菌可存活、活化免疫處理感染、可逆<br>※高劑量抑菌型可能呈殺菌效果；低劑量殺菌型可能呈抑菌效果" },
        { l: "殺菌型藥物代表", v: "<strong>細胞壁（多為殺菌）</strong>：<span class='hi'>β-Lactam 類、Bacitracin、Glycopeptide 類 (Vancomycin)</span><br><strong>細胞膜</strong>：<span class='hi'>Daptomycin</span>（＋Polymyxins）<br><strong>核醣體</strong>：30S <span class='hi'>Aminoglycosides</span>；50S <span class='hi'>Streptogramins、Telithromycin</span>（＋Lefamulin）<br><strong>細胞核</strong>：<span class='hi'>Quinolone (Levofloxacin)、Rifampin</span>" },
        { l: "抑菌型藥物代表", v: "<strong>核醣體（80% 為抑菌）</strong>：50S <span class='hi'>Chloramphenicol、Clindamycin、Macrolides</span>；30S <span class='hi'>Tetracycline 類</span>；70S <span class='hi'>Oxazolidinones (Linezolid)</span>（有時被歸類在殺菌型）<br><strong>葉酸代謝（皆為抑菌）</strong>：<span class='hi'>Sulfonamide、Trimethoprim</span>（兩者併用成殺菌型）<br>※tRNA：Mupirocin、Linezolid" }
      ]
    },
    {
      id: "inf-ov-2", sub: "overview",
      title: "肝腎功能不佳的藥物劑量調整（四大例外必考！）",
      sci: "Renal & Hepatic Dose Adjustment",
      prompt: "腎功能不佳需調量/禁忌藥與 4 大例外；肝功能不佳需調量/禁忌藥",
      fields: [
        { l: "腎功能不佳 — 需調整劑量", v: "Aminoglycosides、Aztreonam、Carbapenem、<strong>Cephalosporin*1</strong>、Clarithromycin、Cycloserine、Daptomycin、<strong>Penicillin*2</strong>、Telavancin、Telithromycin、SMX-TMP、<strong>Quinolones*3</strong>" },
        { l: "腎功能不佳 — 禁忌藥物", v: "Sulfonamide（長效型）、<strong>Tetracyclines*4</strong>" },
        { l: "腎功能「四大例外」（必背！）", v: "<span class='hi'>*1</span>：除了 Cepha 3rd 的 <span class='hi'>Ceftriaxone</span> 不需降劑量（60% 經膽汁代謝）<br><span class='hi'>*2</span>：除了第二代 <span class='hi'>Penicillins 類</span>（Nafcillin、Dicloxacillin、Oxacillin 等）不需降劑量（靠膽汁代謝）<br><span class='hi'>*3</span>：除了 <span class='hi'>Moxifloxacin</span> 不經腎代謝（經肝代謝由膽汁排出）<br><span class='hi'>*4</span>：除了長效型 Tetracyclines（<span class='hi'>Doxycycline、Minocycline、Tigecycline</span>）", mn: true },
        { l: "肝功能不佳 — 需調整 / 禁忌", v: "<strong>需調整</strong>：<span class='hi'>Chloramphenicol</span>（脂溶高）、<span class='hi'>Erythromycin（尤其 estolate</span>，脂溶高由膽汁排）、Clindamycin、Metronidazole、Tigecycline<br><strong>禁忌</strong>：<span class='hi'>Moxifloxacin</span>" }
      ]
    },
    {
      id: "inf-ov-3", sub: "overview",
      title: "可否穿過 BBB（進入 CSF）總整理",
      sci: "CSF / Blood-Brain Barrier Penetration",
      prompt: "哪些脂溶性高可直接進 CSF？哪些發炎才進？哪些無法進入？",
      fields: [
        { l: "可進入 CSF（脂溶性高，全背！）", v: "<span class='hi'>Chloramphenicol、Sulfonamides、Trimethoprim (TMP)、☆Rifampin、Metronidazole、Cefepime、Minocycline</span>" },
        { l: "發炎時才可進入 CSF", v: "<span class='hi'>Penicillin G</span>、Ampicillin、Piperacillin、Oxacillin、Nafcillin、Cefuroxime、Cefotaxime、Ceftriaxone、Ceftazidime、Cefepime、Aztreonam、Ciprofloxacin、Vancomycin、Meropenem" },
        { l: "無法進入 CSF（脂溶性低）", v: "<span class='hi'>☆Cefazolin</span>、Cefoxitin、<span class='hi'>Erythromycin</span>、Clarithromycin、Azithromycin（macrolide 類）、Clindamycin、<span class='hi'>Tetracycline</span>、Gentamicin / Tobramycin / Amikacin (aminoglycosides)、<span class='hi'>Doxycycline</span>" }
      ]
    },
    {
      id: "inf-ov-4", sub: "overview",
      title: "五大抗生素抗藥性機轉總整理",
      sci: "Antibiotic Resistance Mechanisms",
      prompt: "β-lactam、Macrolide、Aminoglycoside、Tetracycline、Vancomycin 抗藥機轉",
      fields: [
        { l: "β-lactam", v: "<span class='hi'>β-lactamase</span> 水解、改變 <span class='hi'>PBP</span> 結構" },
        { l: "Macrolide", v: "<span class='hi'>改變 50S 結合位</span>" },
        { l: "Aminoglycoside", v: "1. <span class='hi'>需氧運輸系統缺乏</span>，無法進入厭氧菌<br>2. 改變 30S 結合位<br>3. <span class='hi'>合成代謝酵素（轉乙醯酶、轉核苷酸酶等）</span>" },
        { l: "Tetracycline", v: "1. 無法進入或被 <span class='hi'>Tet efflux pump 排出（對 Tige- 沒用）</span><br>2. 產生蛋白質干擾核醣體結合　3. 產生酵素去活化" },
        { l: "Vancomycin", v: "將 Peptidoglycan 末端 <span class='hi'>D-Ala 用 D-Lactate 取代</span>" }
      ]
    },
    {
      id: "inf-ov-5", sub: "overview",
      title: "考試常見菌首選 ＆ 替代用藥",
      sci: "High-Yield Pathogen Drug Choices",
      prompt: "綠膿桿菌、淋病、困難梭狀桿菌、立克次體、披衣菌首選藥",
      fields: [
        { l: "綠膿桿菌 Pseudomonas aeruginosa", v: "（食道、泌尿道、肺炎、菌血症）<br><strong>一線</strong>：①Cephalosporin: <span class='hi'>Cefoperazone、Ceftazidime</span> ②FQ: <span class='hi'>Ciprofloxacin</span><br><strong>替代</strong>：Cefuroxime、Antipseudomonal Penicillin (5種)併 Aminoglycoside、Carbapenem、Aztreonam", tx: true },
        { l: "淋病奈色氏菌 N. gonorrhoeae (108-1)", v: "（泌尿道）<strong>一線</strong>：<span class='hi'>Ceftriaxone、Cefixime</span>｜<strong>替代</strong>：<span class='hi'>Fluoroquinolones</span>（PCN 過敏孕婦可用 Spectinomycin）", tx: true },
        { l: "困難梭狀桿菌 C. difficile", v: "（腹瀉、偽膜性結腸炎）<strong>一線</strong>：<span class='hi'>Metronidazole</span>｜<strong>替代</strong>：<span class='hi'>Vancomycin (口服)</span>", tx: true },
        { l: "立克次體 Rickettsia（洛磯山斑疹熱）", v: "<strong>一線</strong>：<span class='hi'>Doxycycline</span>（長效，口服吸收好不易受干擾）｜<strong>替代</strong>：<span class='hi'>Chloramphenicol</span>（小孩不適用 tetracyclines 時）", tx: true },
        { l: "披衣菌 Chlamydia trachomatis", v: "（砂眼：畏光、疼痛、流淚）<strong>一線</strong>：<span class='hi'>Doxycycline</span>｜<strong>替代</strong>：<span class='hi'>Fluoroquinolones</span>", tx: true }
      ]
    },

    // ==================== ① 抑制細胞壁 ====================
    {
      id: "inf-cw-1", sub: "cellwall",
      title: "Penicillins 總論 ＆ 第一代",
      sci: "β-lactam: Penicillin G / Benzathine / Penicillin V",
      prompt: "作用機轉、可口服清單、Probenecid 交互作用、梅毒用藥",
      fields: [
        { l: "細胞壁抑制劑通則 ＆ 機轉", v: "副作用小、孕婦可用、皆為殺菌型。<br><span class='hi'>藉由 porin 進入，與 PBP 結合，抑制 transpeptidase</span>。" },
        { l: "Penicillins 必考五大重點", v: "① 第二代能肝代謝，可用於腎功能不良<br>② <strong>可口服</strong>：Penicillin V、Cloxacillin、Dicloxacillin、Amoxicillin、Carbenicillin<br>③ 併用 <span class='hi'>Probenecid</span> 抑制腎小管分泌 → 增加血中濃度<br>④ 過敏性休克 → <span class='hi'>Epi 治</span> → 先做 PCN skin test (PST)" },
        { l: "第一代：G(+)（搭 β-lactamase inhibitor）", v: "• <strong>Penicillin G</strong>：不可口服<br>• <span class='hi'>Benzathine penicillin</span>：<span class='hi'>半衰期長 (107-2)</span>、IM 肌肉注射、<span class='hi'>治梅毒</span><br>• <strong>Penicillin V</strong>：可口服" }
      ]
    },
    {
      id: "inf-cw-2", sub: "cellwall",
      title: "Penicillins 第二代（抗葡萄球菌）",
      sci: "Penicillinase-resistant / Antistaphylococcal Penicillins",
      prompt: "Methicillin / Nafcillin / Oxacillin / Cloxacillin / Dicloxacillin 副作用與給藥",
      fields: [
        { l: "抗菌譜與特點", v: "G(+)、<span class='hi'>主要抗葡萄球菌、抗 β-lactamase</span>；對 altered PBP 之 <span class='hi'>MRSA 無效 → 改用 Vancomycin</span>。<br>肝代謝，可用於腎功能不良。" },
        { l: "IV 給藥三藥（記各自獨特副作用！）", v: "• <strong>Methicillin</strong>：<span class='hi'>間質性腎炎</span> (IV)<br>• <span class='hi'>Nafcillin</span>：<span class='hi'>中性球缺乏</span> (IV)<br>• <span class='hi'>Oxacillin</span>：<span class='hi'>肝炎</span> (IV 粉末)" },
        { l: "可口服二藥", v: "<span class='hi'>Cloxacillin、Dicloxacillin</span>（可口服）" }
      ]
    },
    {
      id: "inf-cw-3", sub: "cellwall",
      title: "Penicillins 第三代（廣效 ＆ 抗綠膿）",
      sci: "Amino- / Carboxy- / Ureido-penicillins",
      prompt: "Amoxicillin 特色、Carboxy vs Ureido 抗綠膿桿菌與口訣",
      fields: [
        { l: "共通特點", v: "廣效 G(+) &gt; G(-)，仍會被 β-lactamase 水解。" },
        { l: "Aminopenicillin（Ampicillin, Amoxicillin）", v: "<span class='hi'>Amoxicillin 口服效果最好</span>（有 O 可口服）；<span class='hi'>所有 Penicillins 只有 Amoxicillin 不受食物影響</span>；<span class='hi'>治鏈球菌咽喉炎</span>。" },
        { l: "Carboxypenicillin（Carbenicillin, Ticarcillin）", v: "對 G(-) 如 <span class='hi'>Pseudomonas a. 有效 (107-1)(108-1)</span>" },
        { l: "Ureidopenicillin（Piperacillin, Mezlocillin, Azlocillin）", v: "對 <span class='hi'>Klebsiella p.、Pseudomonas a. 均有效</span>" },
        { l: "記憶口訣", v: "• 都有 car（Carbenicillin / Ticarcillin）→ 開車去撞綠膿桿菌<br>• 阿祖(Azlo-)用水管(Pipe-)戳，梅子落(Mezlo-) → 抗綠膿桿菌", mn: true }
      ]
    },
    {
      id: "inf-cw-4", sub: "cellwall",
      title: "Cephalosporins 總論 ＆ 一、二代",
      sci: "1st & 2nd Gen Cephalosporins + MTT Group",
      prompt: "術前預防首選、唯一過 BBB 二代、含 MTT group 四藥",
      fields: [
        { l: "總論 ＆ MTT group（必考！）", v: "似 Penicillin，較不易被 β-lactamase 分解。<br><span class='hi'>含 MTT group（二代×3 + 三代×1）</span>：<strong>Cefamandole、Cefmetazole、Cefotetan、Cefoperazone</strong> (dole, zole, zone, tan) → ① <span class='hi'>Disulfiram-like reaction</span> ② <span class='hi'>凝血異常</span>" },
        { l: "第一代（部分 G+、少 G-）", v: "• Cephalexin (oral)、Cefadroxil、Cephalothin<br>• <span class='hi'>Cefazoline (IV)</span>：<span class='hi'>手術前預防用藥首選 (106-1)</span><br>※口訣：所有 cefa- 發音都是第一代，除了兩個二代「法國 cefaclor 的曼陀珠 cefamandole」" },
        { l: "第二代（部分 G+、部分 G-、抗流感嗜血桿菌）", v: "Cefoxitin (IV)、Cefaclor、Cefprozil、Cefamandole、Cefmetazole (IV)、Cefotetan、Cefonicid、Ceforanide、Loracarbef<br>• <span class='hi'>Cefuroxime</span>：<span class='hi'>唯一二代可穿 BBB</span>" },
        { l: "MTT ＆ 一二代口訣", v: "• MTT：泰坦(Cefotetan)與曼陀珠(Cefamandole)喝酒，但巴拉松(Cefoperazone)沒帶鎖(Cefmetazole)／舔舔饅頭買它走(二代)配肉鬆(三代)<br>• 一代：有人來信(Cephalexin)，叫我去濁水溪(Cefadroxil)揍人(Cefazoline)；手術是一種蹂躪(Cefa-zolin)<br>• 二代：泰坦(Cefotetan)的剋星(Cefoxitin)是曼陀珠(Cefamandole)，赴樓新(Cefuroxime)沒帶鎖(Cefmetazole)就回法國(Cefaclor)", mn: true }
      ]
    },
    {
      id: "inf-cw-5", sub: "cellwall",
      title: "Cephalosporins 第三至六代",
      sci: "3rd / 4th / 5th / 6th Gen Cephalosporins",
      prompt: "三代抗綠膿/淋病/腦膜炎、四代 Cefepime、五代抗 MRSA、六代鐵運輸",
      fields: [
        { l: "第三代（少 G+、更多 G-、可穿 BBB 治腦膜炎）", v: "• <span class='hi'>Cefoperazone、Ceftazidime</span>：<span class='hi'>Pseudomonas 有效</span><br>• <span class='hi'>Ceftriaxone</span>：<span class='hi'>治淋病首選 (108-1)</span>；<span class='hi'>50% 膽汁代謝 → 可用於腎功能不良</span><br>• <span class='hi'>Cefixime</span>：淋病口服（太爽 xone 就要修理 fix）<br>• 其他：Cefotaxime、Cefpodoxime、Ceftizoxime、Ceftibutin、Moxalactam" },
        { l: "第四代（＝1~3 代優點）", v: "<span class='hi'>Cefepime、Cefpirome</span>：抗 chromosomal β-lactamase、<span class='hi'>Pseudomonas 有效</span>、可進 BBB" },
        { l: "第五代", v: "<span class='hi'>Ceftaroline、Ceftobiprole</span>：<span class='hi'>MRSA 有效</span>" },
        { l: "第六代", v: "<span class='hi'>Cefiderocol</span>：被動擴散＋<span class='hi'>鐵運輸蛋白</span>；治抗藥性 G(-)，但對 G(+)、厭氧菌無效" },
        { l: "記憶口訣", v: "• 四代：是(4)誰放屁(cefepime)！屁臭到腦裡（進 BBB）<br>• 五代：塔洛琳(Ceftaroline)大帝很強（抗 MRSA）／誰扶她蹂躪？我(5)", mn: true }
      ]
    },
    {
      id: "inf-cw-6", sub: "cellwall",
      title: "Monobactams・Carbapenems・β-lactamase 抑制劑/誘發劑",
      sci: "Aztreonam / Imipenem / Clavulanate / Avibactam",
      prompt: "不交互過敏單環、Cilastatin、非 lactam 環抑制劑、三大誘發劑",
      fields: [
        { l: "Monobactams — Aztreonam", v: "單環結構，對 β-lactamase 有阻抗性；<span class='hi'>只對 G(-) 嗜氧菌有效</span>。<br><span class='hi'>較少過敏 → Penicillin 過敏且 G(-) 感染首選</span>（少一個環，不和其他 β-lactam 類交互過敏）" },
        { l: "Carbapenems（Imipenem / Meropenem / Ertapenem）", v: "<span class='hi'>廣效 G(+)(-) 厭氧菌（對 NDM-1 無效）</span>，後線抗藥菌。<br>• <span class='hi'>Imipenem</span>：易被腎小管 dehydropeptidase 水解 → 常合併 <span class='hi'>Cilastatin</span> (dehydropeptidase inhibitor) → <span class='hi'>Tienam (109-1)</span><br>• Meropenem、Ertapenem：不須合併 Cilastatin" },
        { l: "β-lactamase inhibitors", v: "Clavulanate、Sulbactam、Tazobactam（常與 Penicillin 除了二代合併使用 107-1）<br><strong>非 lactam 環</strong>：<span class='hi'>Avibactam、Vaborbactam、Relebactam</span>" },
        { l: "Potent inducers of β-lactamase（三大誘發劑）", v: "① <span class='hi'>Ampicillin</span> (Penicillins 3rd)　② <span class='hi'>Cefoxitin</span> (Cepha 2nd)　③ <span class='hi'>Imipenem</span> (Carbapenems)" },
        { l: "口訣", v: "• 孤單(Monobactam)的哈特利(Aztreonam)心情不好(G-)需要氧氣(嗜氧)<br>• 希拉蕊(Cilastatin)很有錢，要用我是 i-pen(Imipenem)<br>• 非環抑制劑：真假(Rele-)？瑋柏(Vabor-) 拍 AV(Avi-) 不戴套(非環)", mn: true }
      ]
    },
    {
      id: "inf-cw-7", sub: "cellwall",
      title: "Glycopeptides（Vancomycin 等）",
      sci: "Vancomycin / Teicoplanin / Dalbavancin / Telavancin / Oritavancin",
      prompt: "作用機轉、MRSA 首選、Red man syndrome、半衰期最長者",
      fields: [
        { l: "Vancomycin 機轉與適應症", v: "① 三環、分子太大 → <span class='hi'>只對 G(+) 有效</span><br>② <span class='hi'>抑制 transglycosylase（與 D-Ala-D-Ala 結合）(106-2)</span><br>③ <span class='hi'>Penicillins 過敏且 G(+) 感染首選、MRSA 首選</span>；常併 Gentamicin (30S) 抗腸球菌<br>④ IV 為主；<span class='hi'>口服治 Metronidazole 無效之困難梭狀桿菌腸炎</span>" },
        { l: "抗藥性 ＆ 副作用", v: "<strong>抗藥性</strong>：末端 D-Ala 用 <span class='hi'>D-Lactate</span> 取代<br><strong>副作用</strong>：① <span class='hi'>Red man syndrome</span>（Histamine 大量釋放）、靜脈炎 → 點滴慢給 ② 併用 Aminoglycoside 增耳、腎毒性" },
        { l: "同類其他藥物", v: "• <strong>Teicoplanin</strong>：不易穿 BBB、半衰期 24 小時<br>• <strong>Dalbavancin</strong>：<span class='hi'>半衰期最長 (&gt;10 天，一週一次)</span>，可用於 Vancomycin 抗藥株<br>• <strong>Telavancin、Oritavancin</strong>：最新（Telavancin 也可用於 Vancomycin 抗藥株）" },
        { l: "口訣", v: "• 用萬(Vanco-)劍(Genta-)彈處理糞屎(腸球菌)兄弟，也可 for MRSA<br>• 鐵口騙你(Teicoplanin)，舔那(Tela-)痘疤(Dalba-)", mn: true }
      ]
    },
    {
      id: "inf-cw-8", sub: "cellwall",
      title: "其他細胞膜/壁藥物（Daptomycin / Polymyxin / Bacitracin / Fosfomycin / Cycloserine）",
      sci: "Daptomycin / Polymyxin / Bacitracin / Fosfomycin / Cycloserine",
      prompt: "為何 Daptomycin 不能治肺炎？CRAB/CRE 用藥？BP 去磷酸化？",
      fields: [
        { l: "Daptomycin（細胞膜）", v: "① 與 <span class='hi'>Ca 離子</span>偕同，結合細胞膜造成 <span class='hi'>K+ 流出</span>、細胞死亡<br>② 對 Vancomycin 抗藥株有效（後線），治抗藥 G(+)、MRSA<br>③ <span class='hi'>會被 surfactant 去活性，故不能治療肺炎</span><br>④ 副作用：<span class='hi'>肌肉病變</span>" },
        { l: "Polymyxin（細胞膜）", v: "分解細胞膜之脂蛋白破壞細胞膜；治 G(-) <span class='hi'>CRAB、CRE</span>" },
        { l: "Bacitracin（細胞壁）", v: "① 抗 G(+)，<span class='hi'>抑制 BP dephosphorylation (106-1)</span>（口訣：攜帶 M，形成卜，翻牆）<br>② <span class='hi'>毒性大，作外用軟膏</span>（與 Neomycin 合用）" },
        { l: "Fosfomycin ＆ Cycloserine", v: "• <strong>Fosfomycin</strong>：抑制 <span class='hi'>enolpyruvate transferase</span>（抑制 G 變 M）<br>• <strong>Cycloserine</strong>：抑制 <span class='hi'>Alanine racemase</span> (L-Ala→D-Ala) ＆ <span class='hi'>D-Ala-D-Ala ligase</span>" }
      ]
    },

    // ==================== ② 抑制蛋白質合成 ====================
    {
      id: "inf-pr-1", sub: "protein",
      title: "Aminoglycosides（30S 殺菌型）",
      sci: "Strepto- / Genta- / Tobra- / Kana- / Amikacin / Neo- / Spectinomycin",
      prompt: "Concentration dependent、三大副作用、最不易抗藥、孕婦淋病替代",
      fields: [
        { l: "機轉與藥動特色", v: "① 抑制起始作用、mRNA misreading、提早結束；<span class='hi'>殺菌型、Concentration dependent</span>（cf. time dependent: PCN, Vancomycin）<br>② 廣效 <span class='hi'>G(-) &gt; G(+)</span>、<span class='hi'>厭氧菌無效</span>（需氧氣帶入細胞內 → 記好氧 G-）<br>③ <span class='hi'>不可口服 → IV/IM</span>；常和 β-lactam 併用；<span class='hi'>100% 腎絲球過濾排出 (107-2)</span>（cf. PCN 腎小管分泌）" },
        { l: "三大副作用（必考！）", v: "1. <span class='hi'>腎毒性</span>（勿併 Amphotericin B、Vancomycin 107-1）<br>2. <span class='hi'>耳毒性</span>（勿併 Furosemide）<br>3. <span class='hi'>神經肌肉阻斷</span>（Curare-like effect：抑 ACh 釋放；用 Calcium gluconate、AChE inhibitor 治）" },
        { l: "各藥特色", v: "• <strong>Streptomycin</strong>：與 PCN G 併用抗腸球菌（辨：Streptogramins 是 50S）<br>• <span class='hi'>Amikacin</span>：<span class='hi'>最不易被水解（不易有抗藥性）</span><br>• <strong>Neomycin</strong>：毒性大，作軟膏（cf. Bacitracin）<br>• <span class='hi'>Spectinomycin</span> (unusual fused 3-ring)：<span class='hi'>PCN 過敏之孕婦淋病</span><br>• 其他：Gentamicin、Tobramycin、Kanamycin、Sisomicin、Netilmicin、Plazomicin (新藥)" },
        { l: "口訣", v: "尼歐(Neomycin)好像(台語 Kanamycin)歌星(Amikacin) → 喇叭太大聲影響聽力", mn: true }
      ]
    },
    {
      id: "inf-pr-2", sub: "protein",
      title: "Tetracyclines（30S 抑菌型）",
      sci: "Short / Intermediate / Long-acting (Doxy / Mino / Tigecycline)",
      prompt: "首選菌種、NDM-1 唯一用藥、金屬螯合、牙齒骨骼與光敏感",
      fields: [
        { l: "機轉・抗菌譜・首選", v: "① <span class='hi'>阻斷 tRNA binding</span>；廣效（好氧厭氧 G+ G-）<br>② <span class='hi'>立克次體、披衣菌、黴漿菌、部分原蟲(阿米巴) 首選</span>（8 歲以下小孩立克次體改用 Chloramphenicol 106-1）<br>③ 抗藥性：Tet efflux pump → <span class='hi'>但對 Tigecycline 沒用</span>" },
        { l: "藥動與副作用", v: "• <span class='hi'>口服吸收佳</span>：Doxy-、Mino-（Tige- 不可口服）；<span class='hi'>Doxy-、Mino-、Tige- 可用於腎功能不良</span><br>• <span class='hi'>與金屬離子螯合</span> → 不可與制酸劑、鐵劑、奶類併用<br>• 副作用：① <span class='hi'>牙齒變黃變黑、影響骨骼、胎兒畸形（小孩孕婦禁用）</span> ② <span class='hi'>光敏感性</span>（尤其 Demeclo-、Doxy-；cf. Amiodarone）" },
        { l: "短 / 中 / 長效分類", v: "• <strong>短效</strong>：Tetracycline、Oxytetracycline、Chlortetracycline<br>• <strong>中效</strong>：Demeclocycline、Methacycline<br>• <strong>長效（常用）</strong>：Doxycycline、Minocycline、<span class='hi'>Tigecycline (NDM-1 唯一用藥)</span>、Eravacycline、Omadacycline (比 Tige 強 4 倍)" },
        { l: "口訣", v: "短：四周環海含鈣→影響骨頭牙齒｜中：梅杜莎(Metha-)的米(Demeclo-)｜長：都市(Doxy-)小(Mino-)老虎(Tige-)；糯米(Mino)很油不易受食物干擾，多洗(Doxy)幾次→長效", mn: true }
      ]
    },
    {
      id: "inf-pr-3", sub: "protein",
      title: "Macrolides ＆ Ketolides（50S）",
      sci: "Erythromycin / Clarithromycin / Azithromycin / Telithromycin",
      prompt: "退伍軍人/黴漿菌首選、CYP450 例外、膽汁鬱積肝炎、QT 延長",
      fields: [
        { l: "Macrolides 機轉與適應症", v: "① 抑制 <span class='hi'>peptidyl transferase → P site 無法換到 A site (translocation)</span><br>② 主要 G(+) 部分 G(-)<br>③ <span class='hi'>退伍軍人菌 Legionella、黴漿菌 Mycoplasma 首選</span><br>④ <span class='hi'>抑制 CYP450（Azithromycin 不影響）</span>；抗藥性：改變 50S 結合位" },
        { l: "各藥特色與副作用", v: "• <span class='hi'>Erythromycin</span>（脂溶但不過 BBB）：<span class='hi'>膽汁排出，腎功能不良可用</span>；副作用：膽汁鬱積性肝炎（孕婦小孩禁用；腸衣錠 Erythromycin estolate）<br>• <strong>Clarithromycin</strong>：口服效果↑<br>• <strong>Azithromycin</strong>：半衰期最長、不影響 CYP450" },
        { l: "Ketolides — Telithromycin", v: "<span class='hi'>殺菌型</span>、較無抗藥性；副作用：<span class='hi'>QT 延長</span>" },
        { l: "口訣", v: "紅色(Erythro-)的凱莉(Clarithro-)變成奇怪(阿奇 Azithro-)的巨人(Macrolides)", mn: true }
      ]
    },
    {
      id: "inf-pr-4", sub: "protein",
      title: "Chloramphenicol・Clindamycin・Streptogramins・Lefamulin（50S）",
      sci: "Amphenicol / Lincosamides / Streptogramins / Pleuromutilins",
      prompt: "灰嬰症候群、再生不良性貧血、偽膜性大腸炎、MRSA/VRE 藥",
      fields: [
        { l: "Chloramphenicol（Amphenicol）", v: "① 阻斷 tRNA binding、抑制 peptidyl transferase；廣效 G(+)(-) 厭氧、立克次體<br>② 小孩立克次體（不可用 Tetracycline）、PCN 過敏/抗藥腦膜炎（脂溶高過 BBB）；抑制 CYP450<br>③ 副作用：① <span class='hi'>Gray baby syndrome（嬰兒缺乏 UDP-glucuronyl transferase）</span> ② <span class='hi'>再生不良性貧血 → G6PD 禁用</span>（同磺胺類）" },
        { l: "Clindamycin（Lincosamides）", v: "① 抗 G(+) 似 Erythromycin，對大部分厭氧菌有效（<span class='hi'>鬆脆桿菌 B. fragilis 有抗藥性 → 改用 Metronidazole</span>）<br>② 副作用：<span class='hi'>偽膜性大腸炎（困難梭狀桿菌腸炎）→ Metronidazole、Vancomycin 治</span>" },
        { l: "Streptogramins ＆ Pleuromutilins", v: "• <strong>Quinupristin-dalfopristin</strong>（Streptogramins，辨：Streptomycin 是 30S）：殺菌型，<span class='hi'>MRSA、VRE 有效</span><br>• <strong>Lefamulin</strong>（Pleuromutilins）：殺菌型新藥，抗菌活性與 Macrolides 相似" }
      ]
    },
    {
      id: "inf-pr-5", sub: "protein",
      title: "Oxazolidinones（70S）＆ 核醣體 5 步驟總整理",
      sci: "Linezolid / Tedizolid & 5 Steps of Protein Synthesis Inhibition",
      prompt: "抑制 70S 起始複合物、SSRI 交互作用、核糖體 5 步驟對應藥物",
      fields: [
        { l: "Oxazolidinones（Linezolid / Tedizolid，IV/口服）", v: "結合 50S 中的 <span class='hi'>23S</span>，抑制 <span class='hi'>70S 起始複合物形成</span>。<br>主要對 G(+)、<span class='hi'>MRSA、VRE 有效</span>；Linezolid 可作 Vancomycin(僅IV) 治 MRSA 替代藥。<br>注意：<span class='hi'>Serotonin 釋放（無選擇抑 MAO），與 SSRI 併用時注意</span>。" },
        { l: "核糖體抑制 5 步驟總整理（必考！）", v: "① <strong>抑制起始作用</strong>：Aminoglycoside (抑 30S+50S 結合)、Oxazolidinones (結 50S 抑起始複合物)<br>② <strong>抑制 tRNA 結合 mRNA</strong>：Tetracycline、Chloramphenicol<br>③ <strong>抑制肽鍵生成</strong>：Chloramphenicol、Erythromycin、Ketolide、Streptogramin<br>④ <strong>抑制轉位 (translocation)</strong>：Clindamycin、Erythromycin、Ketolide<br>⑤ <strong>讀取 mRNA 錯誤</strong>：Aminoglycoside" }
      ]
    },

    // ==================== ③ 抗葉酸 ＆ ④ 抑制核酸 ====================
    {
      id: "inf-fd-1", sub: "folate_dna",
      title: "Sulfonamides（抗葉酸）",
      sci: "Sulfacytine / Sulfisoxazole / Sulfadiazine / SMX / Sulfadoxine / Sulfasalazine",
      prompt: "競爭抑制 PABA、尿液結晶、SJS、G6PD 溶血與各效期代表藥",
      fields: [
        { l: "機轉・藥動・副作用", v: "① 似 PABA（只在細菌有）競爭抑制 <span class='hi'>二氫蝶酸合成酶 (dihydropteroate synthetase)</span><br>② 廣效 G(+)(-)（對綠膿、腸球無效，且會刺激立克次體生長）；抑菌型（+TMP＝殺菌型）<br>③ 脂溶高可穿 BBB/胎盤 → <span class='hi'>孕婦禁用</span>；偏酸性易<span class='hi'>尿液結晶 → NaHCO3 鹼化尿液或多喝水</span><br>④ 副作用：① <span class='hi'>Steven-Johnson syndrome</span> ② <span class='hi'>G6PD 溶血 (108-2)</span>（抑骨髓→再生不良貧血）" },
        { l: "速效 (5hr) ＆ 中效 (10hr)", v: "• <strong>Sulfacytine</strong>：半衰期最短<br>• <strong>Sulfisoxazole</strong>（襪子短不易結晶）：<span class='hi'>不易尿液結晶</span>；併 Erythromycin 治兒童中耳炎<br>• <span class='hi'>Sulfadiazine</span>（尿布 diaper 最多結晶）：<span class='hi'>最易尿液結晶</span>；IV 治腦膜炎；加銀離子製成<span class='hi'>燒燙傷軟膏</span> (Silver sulfadiazine)<br>• <strong>Sulfamethoxazole (SMX)</strong>：和 TMP 併用" },
        { l: "長效 (100hr)・吸收不良・局部", v: "• <strong>Sulfadoxine</strong>（都醒→長效）：半衰期最長；併 Pyrimethamine 治瘧疾、弓形蟲<br>• <strong>Sulfasalazine</strong>（腸炎吃沙拉）：腸道代謝成 5-ASA，治<span class='hi'>潰瘍性結腸炎與局部性腸炎</span><br>• <strong>Sulfacetamide</strong>（face→眼）：眼用製劑" }
      ]
    },
    {
      id: "inf-fd-2", sub: "folate_dna",
      title: "TMP・SMX-TMP・Nitrofurantoin・Methenamine",
      sci: "Trimethoprim / Cotrimoxazole (Baktar) / Urinary Antiseptics",
      prompt: "DHFR 抑制、UTI 與 AIDS 伺機感染首選、導尿管預防用藥",
      fields: [
        { l: "Trimethoprim (TMP)", v: "抑制 <span class='hi'>二氫葉酸還原酶 (dihydrofolate reductase)</span>，與 Sulfonamide 協同 (107-1)，抑菌型" },
        { l: "SMX + TMP（Cotrimoxazole / Baktar）", v: "中效＋中效，抑菌＋抑菌＝<span class='hi'>殺菌型</span>。<br><span class='hi'>UTI 首選</span>；<span class='hi'>AIDS 病人感染 Nocardiosis、Pneumocystis carinii、Toxoplasmosis 首選</span>", tx: true },
        { l: "Pyrimethamine + Sulfadoxine", v: "長效＋長效；治弓蟲病和瘧疾" },
        { l: "Nitrofurantoin ＆ Methenamine", v: "• <strong>Nitrofurantoin</strong>：口服治 TMP-SMX 和 FQ 無效之 E. coli 泌尿道感染；致神經病變、溶血性貧血 → <span class='hi'>G6PD 缺乏禁用</span><br>• <strong>Methenamine mandelate/hippurate</strong>：和 Vit C(酸) 併服變成 <span class='hi'>formaldehyde</span>；口服抗 G(-)，<span class='hi'>放置導尿管和泌尿道手術前預防感染首選</span>" }
      ]
    },
    {
      id: "inf-fd-3", sub: "folate_dna",
      title: "Quinolones（抑制核酸，1st ~ 4th Gen）",
      sci: "Nalidixic acid / Cipro- / Levo- / Gati- / Gemi- / Moxifloxacin",
      prompt: "DNA gyrase & Topo IV、Respiratory FQ、不經腎排四代、軟骨禁用",
      fields: [
        { l: "機轉・藥動・副作用", v: "① 抑制 <span class='hi'>DNA gyrase 及 Topoisomerase IV</span>；殺菌型、Concentration dependent<br>② 大部分 G(+)(-)，但<span class='hi'>不可治 MRSA</span>；口服吸收佳；腎排為主（腎虧 Qui-）；制酸劑/金屬離子影響吸收 (cf. Tetracycline)<br>③ <strong>Respiratory FQ</strong>（Levo-, Gati-, Gemi-, Moxi-）：抗 G(+) 好，治①非典型肺炎(黴漿/披衣菌) ②退伍軍人菌 ③TB 二線藥<br>④ 副作用：①光敏感 ②QT 延長 (cf. Telithromycin) ③<span class='hi'>小孩、孕婦禁用（影響軟骨發育）</span>" },
        { l: "第一代 ＆ 第二代", v: "• <strong>1st Nalidixic acid</strong>：舊型沒氟，口服差、效差，UTI<br>• <strong>2nd Norfloxacin</strong>：效差<br>• <span class='hi'>2nd Ciprofloxacin</span>（很 pro 抗綠膿 p）：<span class='hi'>最抗 G(-)、Pseudomonas、炭疽病</span>" },
        { l: "第三代 ＆ 第四代", v: "• <span class='hi'>3rd Levofloxacin</span>：<span class='hi'>較抗 G(+)</span>（其他三代：Enoxacin、Ofloxacin、Lomefloxacin、Pefloxacin）<br>• <strong>4th</strong>（抗 G(+)↑、抗 G(-)↓）：Gatifloxacin、Gemifloxacin、Delafloxacin<br>• <span class='hi'>4th Moxifloxacin</span>：<span class='hi'>抗厭氧菌、半衰期最長 (10hr)、不經腎排出</span>" },
        { l: "口訣", v: "二三四代 → C L M → \"CC LeMon~\"<br>• Cipro 抗 G- ＆ 綠膿；Levo 介於中間；Moxi 魔神仔討厭氧氣(抗厭氧)＋沒有腎臟(不經腎調)<br>• 四代：乾弟(Gati-)跑來借米(Gemi-)，說是拜魔神仔(Moxi-)的啦(Dela-)", mn: true }
      ]
    },

    // ==================== ⑤ 抗結核 ＆ 抗痲瘋 ====================
    {
      id: "inf-tb-1", sub: "tb_leprosy",
      title: "抗結核一線用藥：Isoniazid (INH) ＆ Rifampin (RIF)",
      sci: "INH & RIF (First-line Anti-TB Drugs)",
      prompt: "KatG/Mycolic acid/B6預防/抑CYP3A4 vs RNA pol/促CYP3A4/橘紅尿",
      fields: [
        { l: "Isoniazid (INH) — Prodrug (108-2)", v: "• <strong>機轉</strong>：Prodrug 經 KatG 代謝，和 AcpM、KasA 結合 → <span class='hi'>抑制細胞壁 Mycolic acid 合成</span>、抑 FAS2、產 ROS；<span class='hi'>抑制 CYP3A4</span><br>• <strong>抗藥性</strong>：① <span class='hi'>減少 KatG 表現</span>(無法活化) ② 增加 inhA ③ 增加 ahpC<br>• <strong>代謝</strong>：肝臟 <span class='hi'>N-acetyltransferase</span> 基因多型性（白種人慢、亞洲人快）；口服空腹優<br>• <strong>副作用</strong>：肝毒性、<span class='hi'>周邊神經毒性 → Pyridoxine (Vit. B6) 預防 (107-2)</span>、貧血、drug-induced SLE" },
        { l: "Rifampin (RIF)", v: "• <strong>機轉</strong>：<span class='hi'>抑制 RNA polymerase（β-subunit）</span>；<span class='hi'>促進 CYP3A4 (108-2)</span>；抗藥性：rpoB gene 突變<br>• <strong>特點</strong>：首選、廣效 G(+)(-)；<span class='hi'>脂溶高 → 治腦膜炎 (106-2)</span>、治 Leprosy<br>• <strong>副作用</strong>：肝毒性、<span class='hi'>橘紅尿</span>" }
      ]
    },
    {
      id: "inf-tb-2", sub: "tb_leprosy",
      title: "抗結核：EMB・PZA・Streptomycin・Cycloserine ＆ 口訣",
      sci: "Ethambutol / Pyrazinamide / Streptomycin / Cycloserine",
      prompt: "唯一抑菌一線藥、視神經炎、高尿酸痛風、Osmosis 記憶法",
      fields: [
        { l: "Ethambutol (EMB)", v: "• 抑制細胞壁 <span class='hi'>Arabinoglycan 合成</span> (Arabinosyl transferase)；<span class='hi'>一線藥中唯一抑菌型</span><br>• 不單獨給藥（易抗藥）；腎代謝；副作用：<span class='hi'>視神經炎（紅綠色盲）</span>、痛風" },
        { l: "Pyrazinamide (PZA) — Prodrug", v: "• Prodrug 經 pyrazinamidase 代謝，抑 FAS1、釋放 H+ → <span class='hi'>抑制脂肪酸合成</span><br>• 酸性環境效果佳、脂溶性高、口服效佳；副作用：<span class='hi'>肝毒性、高尿酸（痛風注意）</span>" },
        { l: "Streptomycin ＆ Cycloserine", v: "• <strong>Streptomycin</strong>：cf. Aminoglycosides，不可口服（腎/耳毒性）<br>• <strong>Cycloserine</strong>：廣效 G(+)(-)、抑制細胞壁合成" },
        { l: "必背口訣（含 Osmosis 聯想）", v: "愛瘦奶啊記得(INH)，瑞凡平(RIF)，衣衫不透(EMB)，評論今哪買(PZA)<br>• INH (N)：Neurotoxic (B6預防)、Anemia、SLE、肝毒性<br>• RIF (R)：Red 橘紅尿、CYP450 inducer、脂溶高進 BBB、治 Leprosy<br>• EMB (Eye)：視神經炎/紅綠色盲｜PZA (A)：高 Uric acid 痛風、抑脂肪酸", mn: true }
      ]
    },
    {
      id: "inf-tb-3", sub: "tb_leprosy",
      title: "抗痲瘋用藥（Leprosy）",
      sci: "Dapsone / Rifampin / Clofazimine",
      prompt: "合併使用三藥、G6PD 溶血與 Dapsone 替代藥",
      fields: [
        { l: "Dapsone", v: "似磺胺類機轉、<span class='hi'>G6PD 禁用（溶血）</span>" },
        { l: "Rifampin", v: "合併使用（抑制 RNA polymerase）" },
        { l: "Clofazimine", v: "<span class='hi'>Dapsone 替代藥物、半衰期長（2 個月）</span>" },
        { l: "口訣", v: "That son(Dapsone) 治不了痲瘋，call father 治(Clofazi-，Dapsone 替代藥)", mn: true }
      ]
    },

    // ==================== ⑥ 抗黴菌藥 ====================
    {
      id: "inf-af-1", sub: "antifungal",
      title: "Polyene Macrolides（作用於細胞膜）",
      sci: "Amphotericin B / Nystatin / Natamycin",
      prompt: "結合麥角脂醇打洞、隱球菌腦膜炎併 5-FC、腎毒性",
      fields: [
        { l: "機轉", v: "<span class='hi'>結合到細胞膜上的麥角脂醇 (ergosterol) → 打洞</span>" },
        { l: "Amphotericin B", v: "① <span class='hi'>廣效（大部分黴菌首選，除麴菌）</span>、殺菌型<br>② 治嚴重全身性黴菌感染、<span class='hi'>隱球菌性腦膜炎（併 5-FC，打洞讓 5-FC 進入）</span>、麴菌/念珠菌感染<br>③ 副作用：<span class='hi'>腎毒性強</span>、IV 打太快有毒性 (cf. Vancomycin)；腎代謝" },
        { l: "Nystatin ＆ Natamycin", v: "• <span class='hi'>Nystatin</span>：毒性高，外用抗念珠菌（漱口水）<br>• Natamycin" },
        { l: "口訣", v: "很牛 B (Amphotericin B) 的炸彈 → 炸 cell 膜（am\"pho\" 音像膜）", mn: true }
      ]
    },
    {
      id: "inf-af-2", sub: "antifungal",
      title: "Azoles（咪唑類 ＆ 三唑類）",
      sci: "Ketoconazole / Itra- / Flu- / Vori- / Posaconazole",
      prompt: "C-14-α-demethylase、穿 BBB 1st/2nd/3rd、麴菌/絲狀黴菌首選",
      fields: [
        { l: "共通機轉與禁忌", v: "① <span class='hi'>抑制黴菌 CYP450 中的 C-14-α-demethylase，使 lanosterol 無法去甲基化合成麥角脂醇 (ergosterol)</span><br>② <span class='hi'>不可併用 Amphotericin B</span>" },
        { l: "Imidazole — Ketoconazole (6~9hr)", v: "抑制人類 CYP450；多作外用(洗髮精)；可治 <span class='hi'>Cushing syndrome</span>（抑 cortisol、androgen）；副作用：<span class='hi'>男性女乳症</span>" },
        { l: "Triazoles — Itraconazole & Fluconazole", v: "• <span class='hi'>Itraconazole</span> (30~40hr)：<span class='hi'>不影響人類 CYP450</span>；治<span class='hi'>皮癬菌 (Dermatophytosis)</span><br>• <span class='hi'>Fluconazole</span> (30hr)：<span class='hi'>不影響人類 CYP450、穿 BBB 能力 1st (oral/IV)</span>、腎排除須調整；治隱球菌腦膜炎、皮膜念珠菌；對麴菌/絲狀黴菌無效；最廣泛使用；副作用：SJS" },
        { l: "Triazoles — Voriconazole & Posaconazole", v: "• <strong>Voriconazole</strong> (6~24hr)：抑人類 CYP450；<span class='hi'>麴菌首選</span>；<span class='hi'>穿 BBB 2nd</span>；副作用：<span class='hi'>視神經受損、光敏感性</span><br>• <strong>Posaconazole</strong> (20~66hr)：半衰期最長；<span class='hi'>Azole 類唯一治療絲狀黴菌</span>；抑人類 CYP450；<span class='hi'>穿 BBB 3rd</span>" },
        { l: "口訣", v: "• 蓋地板(Ketoco-)苦行(Cushing)｜一抓(Itra-)頭就脫皮(皮癬菌)，生髮液(Flu-)當飲料喝(隱球菌)<br>• 我哩(Vori-)個去(麴菌)，小美穿薄紗(Posa-)啊嘶(絲黴菌)", mn: true }
      ]
    },
    {
      id: "inf-af-3", sub: "antifungal",
      title: "其他抗黴菌藥（Terbinafine / Echinocandins / 5-FC / Griseofulvin）",
      sci: "Allylamine / Echinocandins / Flucytosine / Griseofulvin",
      prompt: "Squalene epoxidase、β(1,3)glucan、5-FU、紡錘絲與首選速記",
      fields: [
        { l: "Allylamine — Terbinafine (療黴舒)", v: "抑制 <span class='hi'>squalene epoxidase</span> → ①細胞膜無法合成 ②Squalene(毒性)堆積；治甲癬、足癬、白色念珠菌（口訣：對付 squat 要有特 terbina- 殊療黴舒）" },
        { l: "Echinocandins（Caspofungin / Micafungin / Anidulafungin）", v: "抑制 <span class='hi'>β(1,3) glucan synthase</span> → 抑細胞壁合成；治麴菌、念珠菌；<span class='hi'>對 C. neoformans 新型隱球菌無效</span>（口訣：和 baby 依珊 β-1,3 去墾丁 -candin 很 fun；牆壁隱形沒用）" },
        { l: "Flucytosine (5-FC) — 作用於 DNA/RNA", v: "經黴菌 <span class='hi'>cytosine deaminase 代謝為 5-FU → 5-FdUMP</span>；<span class='hi'>可過 BBB</span>；併 Amphotericin B → <span class='hi'>隱球菌腦膜炎</span>；併 Itraconazole → 產色菌；副作用：<span class='hi'>骨髓抑制</span>" },
        { l: "Griseofulvin — 作用於有絲分裂", v: "抑制<span class='hi'>紡錘絲（微小管）形成</span>；<span class='hi'>治皮癬菌 (Dermatophytosis) 首選</span>（甲癬、足癬）（口訣：格林 Gri- 發明殺小管童話）" },
        { l: "抗黴菌首選 ＆ 腎代謝速記", v: "<strong>首選</strong>：皮癬菌 → <span class='hi'>Griseofulvin</span>｜麴菌 → <span class='hi'>Voriconazole</span>｜其他真菌多為 → <span class='hi'>Amphotericin B</span><br><strong>腎代謝</strong>：① Polyene ② Fluconazole", tx: true }
      ]
    },

    // ==================== ⑦ 抗病毒藥 ====================
    {
      id: "inf-av-1", sub: "antiviral",
      title: "抗 HSV / VZV 與抗 CMV 藥物（含 TK 活化總表）",
      sci: "Acyclovir / Trifluridine / Ganciclovir / Foscarnet / Fomivirsen / Cidofovir",
      prompt: "病毒 TK 專一性、Ganciclovir 骨髓抑制、不需磷酸化藥物",
      fields: [
        { l: "抗 HSV、VZV", v: "• <span class='hi'>Acyclovir (106-2)(108-2)</span>：經<span class='hi'>病毒 Thymidine kinase +1P（具病毒專一性）</span>再由宿主 +2P → 似 GTP 競爭抑 DNA pol ＆ 嵌入中斷 DNA。IV 治疱疹腦炎；口服治 HSV-1/2、VZV；副作用：中樞神經毒性。（Valacyclovir 代謝成 Acyclovir；Famciclovir 治 HSV-2）<br>• <strong>Trifluridine</strong>：Pyrimidine 類似物，Acyclovir 抗藥替代；僅局部用於 HSV 角膜炎（僅需宿主 TK；Docosanol 也局部治角膜結膜炎）" },
        { l: "抗 CMV (HHV-5)", v: "• <span class='hi'>Ganciclovir</span>：抗 HSV/VZV/CMV 首選，機轉同 Acyclovir；副作用：① <span class='hi'>骨髓抑制（Acyclovir 不會）</span> ② 中樞、周邊神經毒性（需補 Vit B6）<br>• <strong>Foscarnet (僅 IV)</strong>：<span class='hi'>不需磷酸化</span>；抑 DNA/RNA pol ＆ HIV 反轉錄酶；治抗藥 HSV/VZV<br>• <strong>Fomivirsen</strong>：<span class='hi'>與 CMV mRNA 結合抑蛋白質製造</span>；副作用：眼壓↑<br>• <strong>Cidofovir</strong>：腎毒性" },
        { l: "※Thymidine kinase (TK) 活化表（必考！）", v: "• <strong>需病毒 TK (+1P) ＋ 宿主 TK (+2P)</strong>：<span class='hi'>Acyclovir、Ganciclovir</span><br>• <strong>只需宿主 TK（不需病毒 TK）</strong>：Trifluridine、Cidofovir、Zidovudine<br>• <strong>兩者皆不需</strong>：<span class='hi'>Foscarnet</span><br>※注意：thymidine kinase 與 thymidylate synthase 不同，勿搞混！" }
      ]
    },
    {
      id: "inf-av-2", sub: "antiviral",
      title: "抗 HIV 藥物（六大類機轉 ＆ 孕婦用藥表）",
      sci: "CCR5 / Fusion / NRTIs / NNRTIs / Integrase / Protease Inhibitors",
      prompt: "由外到內六大類代表藥、AZT 骨髓抑制、懷孕可用一線與替代藥",
      fields: [
        { l: "進入抑制（CCR5 / Fusion）", v: "• <strong>CCR5 antagonist — Maraviroc</strong>：使 CCR5 不與 gp41/gp120 結合（口訣：Maroon 5 抗 CCR5）<br>• <span class='hi'>Fusion inhibitor — Enfuvirtide</span>：阻止病毒外套膜與細胞膜融合" },
        { l: "NRTIs（需接 3P，HAART 常用）", v: "• <span class='hi'>Zidovudine (AZT)</span>：Thymidine 類似物，藉<span class='hi'>宿主 TK 磷酸化</span> → 競爭抑 HIV-1 反轉錄酶、卡斷 DNA；常併 Lamivudine；副作用：<span class='hi'>骨髓抑制（併 Ganciclovir 更嚴重）</span><br>• 其他：Lamivudine、Didanosine、Zalcitabine、<strong>Abacavir</strong>（不可與酒精併服，經 alcohol dehydrogenase 代謝）" },
        { l: "NNRTIs（不需接 3P）", v: "直接抑制 HIV-1 反轉錄酶。<br><strong>Nevirapine</strong>（可用於嬰兒避免垂直感染）、Delavirdine、<strong>Efavirenz</strong>（懷孕可用）、Etravirine、<strong>Rilpivirine</strong>（懷孕可用）" },
        { l: "Integrase ＆ Protease Inhibitors", v: "• <strong>Integrase inhibitor — Raltegravir</strong>：阻斷 HIV-1/2 嵌合酶，防病毒卡入宿主 DNA<br>• <strong>Protease inhibitor — Indinavir / Saquinavir / Ritonavir</strong>：阻斷病毒釋出；<span class='hi'>抑制 CYP450</span>" },
        { l: "懷孕婦女可用抗 HIV 藥物", v: "• <strong>NRTIs 一線</strong>：<span class='hi'>Abacavir、Lamivudine、Zidovudine</span><br>• <strong>NNRTIs</strong>：一線 Efavirenz｜替代 Rilpivirine<br>• <strong>PI</strong>：一線 Atazanavir、Ritonavir、Darunavir｜替代 Lopinavir<br>• <strong>II</strong>：一線 Raltegravir", tx: true },
        { l: "由外到內順序口訣", v: "馬拉拉(Mara-) 愛浮潛(Enfu-)，記很多(Zido-)拉密定理(Lami-)，暴動(Ralte-)打(Indi-)", mn: true }
      ]
    },
    {
      id: "inf-av-3", sub: "antiviral",
      title: "抗 HBV / HCV ＆ FDA 核准新冠病毒用藥",
      sci: "HBV / HCV (-previr, -asvir, -buvir) & COVID-19 Drugs",
      prompt: "HBV 類似物與抗藥交叉、HCV 三字尾、Paxlovid / Remdesivir / Molnupiravir",
      fields: [
        { l: "抗 HBV (109-2)", v: "• <strong>Lamivudine (NRTI)</strong>：cytosine 類似物；<span class='hi'>對 Lamivudine 抗藥者不可用 Entecavir</span><br>• <strong>Entecavir</strong>：guanosine 類似物｜<strong>Telbivudine</strong>：thymidine 類似物<br>• <strong>Adefovir dipivoxil</strong>：dATP 類似物｜<strong>Tenofovir (NRTI)</strong>：dATP 類似物、<span class='hi'>抗藥性低</span><br>• <strong>IFN-α</strong>：HBeAg 血清轉換持久性高；禁忌：<span class='hi'>無代償機能肝硬化</span>" },
        { l: "抗 HCV（口服字尾口訣＋併用）", v: "• <strong>NS3/4A protease inhibitor (-previr)</strong>：Telaprevir, Boceprevir, Simeprevir, Paritaprevir, Grazoprevir<br>• <strong>NS5A inhibitor (-asvir)</strong>：Daclatasvir, Ledipasvir, Velpatasvir, Ombitasvir, Elbasvir<br>• <strong>NS5B polymerase inhibitor (-buvir)</strong>：Sofosbuvir (Nucleoside), Dasabuvir (Non-nucleoside)<br>• 併用：Ribavirin、IFN-α" },
        { l: "COVID-19 — Paxlovid (口服)", v: "Protease inhibitor（<strong>Nirmatrelvir + Ritonavir</strong>）<br>① 藥效較好、副作用與交互作用多（<span class='hi'>CYP3A4 inhibitor</span>）② 禁忌：肝病患者；腎差須調量" },
        { l: "COVID-19 — Remdesivir (IV) & Molnupiravir (口服)", v: "• <strong>Remdesivir</strong>：viral RdRp inhibitor (adenosine 類似物 prodrug)；藥效好、交互作用少；監測 GFR/肝功能/PT；<span class='hi'>小孩、孕婦可用</span>；腎差不建議<br>• <strong>Molnupiravir</strong>：ribonucleoside analogue (N-hydroxycytidine prodrug)；藥效較差、副作用少；<span class='hi'>禁忌：孕婦</span>" }
      ]
    },
    {
      id: "inf-av-4", sub: "antiviral",
      title: "抗流感藥物（M2 / NA / PA / PB2）",
      sci: "Anti-Influenza Drugs",
      prompt: "雷氏症候群禁忌、A/B流涵蓋範圍、四種機轉代表藥",
      fields: [
        { l: "重要禁忌提醒", v: "流感、VZV 感染，<span class='hi'>小孩不可用 salicylate (阿斯匹靈) 退燒</span>，會併發<span class='hi'>雷氏症候群 (Reye's syndrome)</span>" },
        { l: "M2 H+ 通道阻斷（阻脫膜 uncoating）", v: "<strong>Amantadine (金剛胺)、Rimantadine (龜剛胺)</strong>：<span class='hi'>僅對 A 流有效</span>、高抗藥性；Amantadine 亦治帕金森症（口訣：很 man 的 2 個人 → 阻 M2 通道）" },
        { l: "神經胺酸酶抑制劑 NA inhibitor（阻釋放）", v: "<span class='hi'>A、B 流皆有效</span>，抑制新病毒釋放：<br>• <strong>Oseltamivir (Tamiflu)</strong>：口服（O 口）<br>• <strong>Zanamivir</strong>：吸入劑（Z 吸），副作用：<span class='hi'>支氣管痙攣</span><br>• <strong>Peramivir</strong>：IV 靜脈注射" },
        { l: "PA ＆ PB2 抑制劑", v: "• <span class='hi'>Baloxavir marboxil</span> (口服)：<span class='hi'>A、B 流皆有效</span>；<span class='hi'>selective PA inhibitor</span>（抑 RNA pol 內切酶活性）<br>• <strong>Pimodivir</strong> (口服)：<span class='hi'>僅對 A 流有效</span>；<span class='hi'>PB2 inhibitor</span><br>※提醒：原講義下方懶人包將 M2 與 NA 的「A+B / 僅A」誤對調，請以上表為準（M2 僅 A、NA 為 A+B）！" }
      ]
    },

    // ==================== ⑧ 抗蟲藥 ====================
    {
      id: "inf-ap-1", sub: "antiparasitic",
      title: "抗瘧藥總整理",
      sci: "Antimalarial Drugs",
      prompt: "血中 vs 肝組織/隱眠小體、金雞納中毒、抗藥惡性瘧與孕婦可用藥",
      fields: [
        { l: "各藥作用點與副作用", v: "• <strong>Chloroquine</strong> (口服)：<span class='hi'>血中裂殖體</span><br>• <strong>Primaquine</strong>：<span class='hi'>組織(肝)裂殖體、隱眠小體、配子體</span>；<span class='hi'>孕婦不可用</span><br>• <strong>Quinine</strong>：對 Chloroquine 抗藥惡性瘧；副作用：低血糖、<span class='hi'>金雞納中毒 (cinchonism：頭暈、嘔吐、下痢、耳鳴)</span><br>• <span class='hi'>Artemisinin</span>：血中裂殖體、<span class='hi'>腦性瘧</span>、效果優於 Quinine；<span class='hi'>孕婦不可用</span>、高比例再發<br>• <strong>Mefloquine</strong>：對抗藥惡性瘧｜<strong>Proguanil</strong>：預防" },
        { l: "臨床處方組合速查", v: "• <strong>間日 / 卵形</strong>：<span class='hi'>Chloroquine + Primaquine</span><br>• <strong>惡性 / 三日（感性）</strong>：Chloroquine<br>• <strong>Chloroquine 抗性惡性瘧</strong>：Quinine + Doxycycline 或 Artemisinin + Mefloquine<br>• <strong>嚴重惡性瘧</strong>：Quinidine、Artemisinin<br>• <strong>旅行者預防</strong>：Mefloquine、Malarone (= Atovaquone + Proguanil)<br>• <strong>可用於孕婦</strong>：<span class='hi'>Mefloquine、Proguanil、Pyrimethamine + Sulfadoxine</span>", tx: true }
      ]
    },
    {
      id: "inf-ap-2", sub: "antiparasitic",
      title: "抗寄生蟲藥速查（線 / 絲 / 絛 / 吸 / 阿米巴 / 錐蟲）",
      sci: "Anthelmintic & Antiprotozoal Quick Reference",
      prompt: "A/M/I/T/P/N 代號對照、蟠尾絲蟲、牛羊肝吸蟲、早期/慢性錐蟲",
      fields: [
        { l: "藥物代號", v: "<strong>A</strong>: <span class='hi'>Albendazole (有肝毒性)</span>｜<strong>M</strong>: Mebendazole｜<strong>T</strong>: Thiabendazole｜<strong>P</strong>: Praziquantel｜<strong>N</strong>: Niclosamide｜<strong>I</strong>: Ivermectin" },
        { l: "蠕蟲速查", v: "• <strong>線蟲</strong>：犬貓蛔 → A, M, I, T, DEC｜其他線蟲 → A, M, I, T<br>• <strong>絲蟲</strong>：<span class='hi'>蟠尾 → I (Ivermectin)</span>｜其他絲蟲 → Doxy, DEC<br>• <strong>絛蟲</strong>：牛/豬/裂頭 → A, N, P｜其他絛蟲 → A, P<br>• <strong>吸蟲</strong>：其他吸蟲 → P｜<span class='hi'>牛羊肝/衛氏 → bithionol、triclabendazole</span>", tx: true },
        { l: "原蟲速查", v: "• <strong>阿米巴</strong>：<span class='hi'>Metronidazole</span><br>• <strong>錐蟲</strong>：早期 → <span class='hi'>Pentamidine、Suramin</span>｜慢性 → <span class='hi'>Melarsoprol、Eflornithine</span>", tx: true }
      ]
    }
  ]
);
