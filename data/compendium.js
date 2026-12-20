window.registerPharmaUnit(
  {
    id: "compendium",
    name: "考前跨科總整理",
    en: "High-Yield Cross-Topic Compendium",
    icon: "📚",
    color: "#0F766E",
    subs: [
      { id: "cyp_pregnancy", name: "CYP3A4 與懷孕用藥", color: "#0F766E" },
      { id: "side_effects", name: "常考副作用與心律不整", color: "#DC2626" },
      { id: "interactions", name: "合併用藥禁忌整理", color: "#EA580C" },
      { id: "prodrugs_special", name: "前驅藥・抗藥菌・痛風", color: "#7C3AED" }
    ]
  },
  [
    // ==================== CYP3A4 與懷孕用藥 ====================
    {
      id: "cmp-cyp-1", sub: "cyp_pregnancy",
      title: "CYP3A4 酵素之誘導劑 vs 抑制劑",
      sci: "CYP3A4 Inducers & Inhibitors",
      prompt: "誘導七藥口訣（卡巴的妹子芬尼芭比）、抑制必背清單（Azithromycin 不影響）",
      fields: [
        { l: "誘導 CYP3A4（加快藥物代謝）", v: "• <strong>抗癲癇藥</strong>：<span class='hi'>Phenytoin、Carbamazepine、Barbiturates、Phenobarbital</span><br>• <strong>其他</strong>：<span class='hi'>Rifampin</span>、<strong>Glucocorticoids（糖皮質素）</strong>、<strong>Pioglitazone</strong><br>• 口訣：「卡巴(Carbamazepine)的妹子—芬尼(Phenytoin)·芭比(Barbiturate)，像糖(糖皮質素)一樣甜，屁股大(Pioglitazone)，拿著來福(Rifampin)誘惑(誘導 CYP)我，快要洩了(加快藥物代謝)。」" },
        { l: "抑制 CYP3A4（減慢代謝易中毒）", v: "• <strong>抗黴菌藥</strong>：<span class='hi'>Fluconazole、Ketoconazole、Itraconazole</span><br>• <strong>巨環類抗生素</strong>：<span class='hi'>Macrolides (Erythromycin)</span>（P.S. <span class='hi'>Azithromycin 不影響</span>）、Troleandomycin<br>• <strong>其他必背</strong>：<span class='hi'>Grapefruit juice（葡萄柚汁）、Ritonavir、Cyclosporine、Cimetidine、Nefazodone、Amiodarone</span>、Diltiazem、Azamulin" }
      ]
    },
    {
      id: "cmp-prg-1", sub: "cyp_pregnancy",
      title: "懷孕須注意之用藥（胎兒／新生兒毒性）",
      sci: "Aminoglycosides / Chloramphenicol / Erythromycin estolate / Sulfonamides / Tetracyclines",
      prompt: "灰嬰症、孕婦膽汁鬱積肝炎、G6PD 溶血與核黃疸、牙齒變黃、軟骨受損、葉酸異常",
      fields: [
        { l: "極高頻必考懷孕禁忌抗生素", v: "• <span class='hi'>Chloramphenicol</span>：<span class='hi'>Gray baby syndrome（缺 UDP-glucuronyl transferase</span>，血管擴張異常發紺灰黑）、G6PD 缺乏新生兒溶血<br>• <span class='hi'>Erythromycin estolate</span>：<span class='hi'>孕婦膽汁鬱積性肝炎 (Cholestatic hepatitis)</span>、新生兒黃疸<br>• <span class='hi'>Sulfonamides</span>：G6PD 缺乏新生兒溶血、<span class='hi'>增加核黃疸 (Kernicterus) 機率</span><br>• <span class='hi'>Tetracyclines</span>：<span class='hi'>牙齒變黃變黑</span>、畸形、肢體發育受損、影響骨骼、光敏感性（尤 Demeclocycline、Doxycycline；cf. Amiodarone）" },
        { l: "其他懷孕須注意用藥", v: "• <strong>Aminoglycosides</strong>：聽毒性、腎毒性、神經肌肉阻斷<br>• <strong>Vancomycin</strong>：聽毒性、Red man syndrome<br>• <strong>Trimethoprim</strong>：葉酸代謝異常<br>• <strong>Quinolones</strong>：<span class='hi'>軟骨受損</span><br>• <strong>Metronidazole</strong>：畸形｜<strong>Nitrofurantoin</strong>：溶血性貧血" }
      ]
    },

    // ==================== 常考副作用與心律不整 ====================
    {
      id: "cmp-se-1", sub: "side_effects",
      title: "常考副作用（上）：肌肉・膀胱・牙齦・光敏感・多毛・EPS・女乳症",
      sci: "Rhabdomyolysis / Hemorrhagic cystitis / Gingival hyperplasia / Photosensitivity / Hirsutism / EPS",
      prompt: "橫紋肌溶解、出血性膀胱炎、牙齦增生三藥、光敏感四類、多毛四藥、EPS、女乳症三藥",
      fields: [
        { l: "肌肉病變・膀胱病變・牙齦增生", v: "• <strong>橫紋肌溶解</strong>：<span class='hi'>Statins、Fibrates（Gemfibrozil、Fenofibrate）</span><br>• <strong>肌痙攣</strong>：Etomidate、Ketamine ｜ <strong>肌鬆弛</strong>：Quinine（治夜間肌痙攣）<br>• <strong>膀胱病變</strong>：<span class='hi'>Cyclophosphamide（出血性膀胱炎，Mesna 預防）</span>、<span class='hi'>Ketamine（膀胱纖維化）</span><br>• <strong>牙齦增生</strong>：<span class='hi'>CCB、Cyclosporine（cf. Tacrolimus 無）、Phenytoin</span>" },
        { l: "光敏感性・多毛症・男性女乳症／陽痿", v: "• <strong>光敏感性</strong>：抗生素 <span class='hi'>Tetracyclines (Doxy-/Demeclo-)、Quinolones</span>；抗心律不整 <span class='hi'>Quinidine (IA)、Amiodarone (III)</span>；其他 Furosemide、HCTZ、NSAIDs (Ibuprofen)、5-FU<br>• <strong>多毛症 (Hirsutism)</strong>：<span class='hi'>Cyclosporine、Danazol（~Androgen）、Minoxidil、Phenytoin</span><br>• <strong>男性女乳症／陽痿</strong>：<span class='hi'>Spironolactone（保鉀利尿）、Cimetidine（H2 blocker）、Ketoconazole</span>" },
        { l: "錐體外症狀 (EPS)", v: "• 非精神科：<span class='hi'>Metoclopramide</span>（D2 阻斷治胃輕癱）、<strong>Metyrosine</strong>（治嗜鉻細胞瘤）<br>• 典型抗精神病藥：強效 <span class='hi'>Haloperidol（最強）</span>、Fluphenazine、Thiothixene；弱效 Chlorpromazine、Thioridazine" }
      ]
    },
    {
      id: "cmp-se-2", sub: "side_effects",
      title: "常考副作用（下）：G6PD 溶血・SJS (HLA 基因型)・抗 α1 / H1 / His 釋放",
      sci: "G6PD Hemolysis / Stevens-Johnson Syndrome (HLA-B) / Alpha-1 & H1 Blockade",
      prompt: "蠶豆症禁藥四類、SJS 四大必背 HLA 基因型配對、姿態低血壓/鎮靜增重/Histamine 釋放",
      fields: [
        { l: "蠶豆症 (G6PD 缺乏) 溶血藥物", v: "• <strong>抗生素</strong>：<span class='hi'>Quinolones、Chloramphenicol、Sulfonamides (SMX+TMP)</span><br>• <strong>抗瘧藥</strong>：<span class='hi'>奎寧類（Pamaquine、Pentaquine、Primaquine）</span><br>• <strong>抗分枝桿菌</strong>：<span class='hi'>Dapsone</span>、Para-aminosalicylic acid、Sulfones<br>• <strong>抗癌藥</strong>：<span class='hi'>Doxorubicin（小紅莓，心臟毒性）、Rasburicase（降尿酸）</span><br>• 其他：Acetylphenylhydrazine、Phenazopyridine（泌尿道止痛）、Nitrofurantoin" },
        { l: "史帝芬強森症候群 (SJS) 與 HLA 基因型（必考配對！）", v: "• <span class='hi'>Abacavir（HIV 用藥）</span> → 檢驗 <span class='hi'>HLA-B*5701</span><br>• <span class='hi'>Allopurinol</span> → 檢驗 <span class='hi'>HLA-B*5801</span><br>• <span class='hi'>Carbamazepine</span> → 檢驗 <span class='hi'>HLA-B*1502</span><br>• <span class='hi'>Dapsone（痲瘋用藥）</span> → 檢驗 <span class='hi'>HLA-B*1301</span><br>• <strong>Sulfonamide</strong> → 檢驗 HLA-A*1101 ｜ 其他：Fluconazole、Voriconazole、Rifampin", tx: true },
        { l: "影響接受器常見副作用藥物", v: "• <strong>抗 α1（姿態性低血壓）</strong>：Metoclopramide、典型抗精神病藥 (<span class='hi'>Chlorpromazine</span>)、<span class='hi'>Quinidine</span>、TCAs、SARI (Trazodone / Nefazodone)<br>• <strong>抗 H1（鎮靜、體重增加）</strong>：Metoclopramide、典型抗精神病藥 (<span class='hi'>Chlorpromazine</span>)、TCAs、SARI、<span class='hi'>Mirtazapine</span><br>• <strong>Histamine 釋放</strong>：<span class='hi'>Vancomycin（Red man syndrome）</span>、<span class='hi'>非去極化週邊骨骼肌鬆弛劑</span>（<span class='hi'>Cisatracurium、Pancuronium、Vecuronium 除外</span>）" }
      ]
    },
    {
      id: "cmp-tdp-1", sub: "side_effects",
      title: "藥物誘發 Torsades de pointes (QT 延長心律不整) 總整理",
      sci: "Class IA / Class III / Macrolides / Fluoroquinolones / Antipsychotics / Terfenadine / Cisapride",
      prompt: "多形式心室心搏過速合併 QT 延長：哪些抗心律不整/抗生素/抗精神病/已下市藥物會誘發？",
      fields: [
        { l: "心血管用藥誘發 Torsades de pointes", v: "• <strong>Class IA (Na⁺)</strong>：<span class='hi'>Quinidine、Procainamide、Disopyramide</span>（~Quinidine，atropine-like 較強）<br>• <strong>Class III (K⁺)</strong>：<span class='hi'>Sotalol、Ibutilide (IV/肝)、Dofetilide (口服/腎)</span>、<span class='hi'>Amiodarone（最罕見）</span><br>• <strong>Ranolazine</strong>：穩定型心絞痛首選（抑 Late Na⁺），會延長 QT 但引發 TdP 罕見" },
        { l: "抗感染 ＆ 中樞神經用藥", v: "• <strong>抗生素</strong>：<span class='hi'>Erythromycin、Clarithromycin、Azithromycin、Telithromycin（肌無力禁用）</span>；<span class='hi'>Levofloxacin、Moxifloxacin、Gatifloxacin</span>；Baktar、Chloroquine、Pentamidine（治錐蟲）<br>• <strong>抗黴菌</strong>：<span class='hi'>Ketoconazole、Itraconazole</span>（可併 5-FC 治麴菌）｜<strong>Amantadine</strong>（抑 M2 抗 A 流、抗 PD/EPS）<br>• <strong>抗精神病</strong>：<span class='hi'>Haloperidol</span>、Thioridazine、<span class='hi'>Ziprasidone（非典型）</span><br>• <strong>TCAs</strong>（Quinidine-like 心臟毒性）：Imipramine、Amitriptyline" },
        { l: "因心臟毒性已下市代表藥 (106 藥師) ＆ 其他", v: "• <span class='hi'>第二代抗組織胺</span>：<strong>Terfenadine、Astemizole</strong>（已下市）<br>• <span class='hi'>Cisapride</span>（5-HT4 agonist，原治 GERD，美國已下市）<br>• 其他：Loperamide、Phenytoin、Carbamazepine、Fluoxetine、Vasopressin" }
      ]
    },

    // ==================== 合併用藥禁忌整理 ====================
    {
      id: "cmp-int-1", sub: "interactions",
      title: "合併用藥禁忌（上）：肌鬆・CV・CNS・Serotonin Syndrome",
      sci: "Succinylcholine+Halothane / Digoxin+Quinidine / Fosphenytoin+D5W / MAOI / Serotonin Syndrome",
      prompt: "惡性高溫組合、Digoxin 禁 Quinidine、D5W 沉澱、易引起 Serotonin Syndrome 的五大類藥物",
      fields: [
        { l: "肌鬆・心血管・中樞神經合併禁忌", v: "• <strong>Succinylcholine ＋ <span class='hi'>Halothane</span></strong> → 易心律不整、<span class='hi'>惡性高溫（解藥 Dantrolene）</span><br>• <strong>Digoxin 禁用 <span class='hi'>Quinidine</span> 解毒</strong> → 降低 Digoxin 腎臟排泄<br>• <strong>Fosphenytoin 禁與<span class='hi'>含糖液體 (D5W)</span> 混合</strong> → 會沉澱<br>• <strong>SSRI 禁併 <span class='hi'>MAOI</span></strong> → 致命 <span class='hi'>Serotonergic syndrome</span><br>• <strong>MAOI</strong>：① 禁併 SSRI / L-dopa / TCA（Serotonin toxicity）② 禁併 <span class='hi'>Tyramine</span>（起司/酒精/交感藥）→ 過度刺激 α1 致 <span class='hi'>Hypertension crisis</span>" },
        { l: "容易引起 Serotonin Syndrome 的五大類藥物", v: "• <strong>(1) 促合成</strong>：<span class='hi'>Phentermine（減重）、L-tryptophan</span>、Cocaine<br>• <strong>(2) 抑代謝</strong>：<span class='hi'>MAOI</span>（Oxazolidinones 如 Linezolid、Phenelzine、Tranylcypromine、Isocarboxazid、Selegiline）<br>• <strong>(3) 促釋放</strong>：<span class='hi'>Mirtazapine、L-dopa、MDMA</span><br>• <strong>(4) 抑回收</strong>：<span class='hi'>TCAs、SSRIs、SNRIs</span>、止吐藥 (<span class='hi'>Ondansetron</span>)、鴉片類 (<span class='hi'>Meperidine、Fentanyl</span>)<br>• <strong>(5) 刺激受體</strong>：<span class='hi'>Buspirone</span>、偏頭痛藥 (<span class='hi'>Dihydroergotamine、Triptans</span>)、LSD、Lithium", tx: true }
      ]
    },
    {
      id: "cmp-int-2", sub: "interactions",
      title: "合併用藥禁忌（下）：麻醉・GI・內分泌・痛風・抗微生物・免疫",
      sci: "Halothane+Epi / PPI+Antacids / Thioamide+Iodide / Allopurinol+6-MP / Azoles+AmpB",
      prompt: "Halothane 禁 Epi、PPI/Sucralfate 禁制酸劑、Iodide 後用、Allopurinol 減量、耳毒性與螯合",
      fields: [
        { l: "麻醉・消化道・內分泌・自泌素禁忌", v: "• <strong>Halothane 不可併 <span class='hi'>Epinephrine</span></strong>（心臟對 Catecholamine 敏感性↑）<br>• <strong>BZD</strong>：① 併 Opioid 易呼吸抑制 ② 服用 TCA 患者不宜<br>• <strong>PPI / Sucralfate</strong>：不與<span class='hi'>制酸劑／抗胃酸藥</span>併用（皆需酸性環境 pH &lt; 4 活化）<br>• <strong>Thioamide ＋ Iodide</strong>：會延長 onset（<span class='hi'>Iodide 必須後用</span>）<br>• <strong>Levothyroxine</strong>：不與金屬製劑及制酸劑併用（影響吸收）｜<strong>Insulin</strong>：易低血糖患者禁用 <span class='hi'>β-blocker</span><br>• <strong>第 2 代抗 H1</strong>：不與 <span class='hi'>CYP450 inhibitor</span> 併用（阻斷 K⁺ 通道致<span class='hi'>心律不整</span>）" },
        { l: "痛風・抗微生物・免疫抑制劑禁忌", v: "• <strong>痛風患者</strong>：不併用 <span class='hi'>Aspirin</span>（競爭尿酸排出）；慢性降尿酸藥會被 <span class='hi'>Penicillin / Sulfonamides</span> 競爭抑制腎小管分泌<br>• <strong>Allopurinol ＋ <span class='hi'>Azathioprine / 6-MP</span></strong>：須減量至 1/4（抑 XO 代謝）<br>• <strong>2nd Penicillin ＋ Probenecid</strong>：抑制腎小管分泌→增血中濃度<br>• <strong>Aminoglycosides ＋ <span class='hi'>Loop diuretics</span></strong>：永久性聽力損傷（耳毒性）<br>• <strong>Tetracyclines / Quinolones</strong>：不與<span class='hi'>制酸劑、金屬離子 (Al/Mg/Fe/Ca/Zn)、奶類、Sucralfate</span> 併用（螯合降吸收）<br>• <strong>Azoles 不可併 <span class='hi'>Amphotericin B</span></strong>（Ergosterol 減少致效↓）｜<strong>Mycophenolate</strong>：併 Cholestyramine / 鎂鋁制酸劑降吸收" }
      ]
    },

    // ==================== 前驅藥・抗藥菌・痛風 ====================
    {
      id: "cmp-pro-1", sub: "prodrugs_special",
      title: "常考前驅藥 (Prodrugs) ＆ 抗藥菌株 (MRSA/VRSA/VRE) 用藥",
      sci: "Type I / Type II / Mixed Prodrugs / Ceftaroline / Vancomycin / Tigecycline / Linezolid / Daptomycin",
      prompt: "細胞內標的/代謝組織活化 vs 細胞外腸道/血液活化、ACEI 三個非前驅藥、MRSA vs VRSA/VRE",
      fields: [
        { l: "Type I（細胞內活化：標的細胞 vs 代謝組織）", v: "• <strong>標的組織/細胞</strong>：Valacyclovir→Acyclovir；<span class='hi'>Acyclovir / Trifluridine</span>（病毒 TK + 宿主磷酸化）；<strong>NRTI (Zidovudine)</strong>（宿主 TK）；<span class='hi'>Capecitabine→5-FU→5-FdUMP</span>；<span class='hi'>Azathioprine→6-MP→TIMP</span>；<span class='hi'>Levodopa</span>（AADC→DA）；<span class='hi'>INH</span>（KatG→Isonicotinic acid）；<span class='hi'>PZA</span>（pncA→Pyrazinoic acid）<br>• <strong>代謝組織</strong>：<span class='hi'>Carbamazepine</span>（→10,11-epoxide）、<span class='hi'>Oxcarbazepine</span>（→MHD）；<strong>Ticlopidine / Clopidogrel / Prasugrel</strong>（CYP450 活化）；Heroin（→6-AM＋Morphine）；Oseltamivir（→carboxylate）；Prednisone（→Prednisolone）；Sulindac（→Sulfide）；Primidone（→PEMA＋Phenobarbital）" },
        { l: "Type II（細胞外）＆ Mixed-Type Prodrugs", v: "• <strong>消化道</strong>：<span class='hi'>Sulfasalazine</span> → 5-ASA<br>• <strong>系統循環（血液）</strong>：<strong>Fosphenytoin</strong> → Phenytoin；<strong>Sacubitril</strong> → Sacubitrilat<br>• <strong>Mixed-Type</strong>：<strong>ACE inhibitors</strong>（<span class='hi'>除 Captopril、Enalaprilat、Lisinopril 外</span>皆前驅藥）；<span class='hi'>Cyclophosphamide</span>（CYP450→4-OH cyclophosphamide，亦可歸 Type I）" },
        { l: "抗藥細菌株可用藥物（MRSA vs VRSA / VRE）", v: "• <strong>MRSA 專用</strong>：5 代頭孢 <strong>Ceftaroline</strong>；Glycopeptides <span class='hi'>Vancomycin（首選）</span>、Teicoplanin、Dalbavancin、Telavancin；Carbapenems <strong>Imipenem</strong>（除 NDM1 外）<br>• <strong>MRSA ＋ VRSA ＋ VRE 皆可用</strong>：Glycopeptides <strong>Oritavancin</strong>/Teicoplanin/Dalbavancin/Telavancin；Tetracyclines <span class='hi'>Tigecycline</span>（可治 NDM1 超級細菌，<span class='hi'>綠膿桿菌無效</span>）；Streptogramins <strong>Quinupristin-Dalfopristin (3:7)</strong>（<span class='hi'>E. faecalis 例外</span>）；Oxazolidinones <span class='hi'>Linezolid / Tedizolid</span>（MAOI 注意 Serotonin syndrome）；Cyclic Lipopeptide <span class='hi'>Daptomycin</span>", tx: true }
      ]
    },
    {
      id: "cmp-gout-1", sub: "prodrugs_special",
      title: "高尿酸血症與痛風藥物總整理",
      sci: "Pyrazinamide / Aspirin / Allopurinol / Febuxostat / Rasburicase / Probenecid / Colchicine",
      prompt: "八大類會「提高尿酸」的藥物、降尿酸（抑合成/促代謝/促排泄）與急性止痛三藥",
      fields: [
        { l: "會「提高尿酸」的藥物（必考！）", v: "• <strong>抗結核</strong>：<span class='hi'>Pyrazinamide (PZA)、Ethambutol (EMB，視神經炎)</span>（降尿酸排出）<br>• <strong>Aspirin</strong>：<span class='hi'>低劑量 (&lt;300 mg) 抑制尿酸分泌（升尿酸）</span>；高劑量 (2400–4000 mg) 抑再吸收<br>• <strong>化療藥</strong>：<span class='hi'>腫瘤溶解症候群 (TLS)</span> 釋放大量核酸<br>• <strong>利尿劑</strong>：Acetazolamide、<span class='hi'>Loop (Furosemide)、Thiazides</span><br>• <strong>免疫抑制劑</strong>：Cyclosporine、Tacrolimus、Mizoribine<br>• <strong>Nicotinic acid (Vit B3)</strong>、<strong>Testosterone / Danazol</strong>、非葡萄糖碳水化合物（Fructose、Glycerin、Xylitol、Sorbitol）、乳酸注射" },
        { l: "「降低尿酸」與「急性止痛」藥物", v: "• <strong>抑合成</strong>：<span class='hi'>Allopurinol</span>（抑 Xanthine Oxidase，注意過敏/SJS 與 6-MP 交互作用）、新藥 <strong>Febuxostat</strong><br>• <strong>促代謝 (Uricase)</strong>：<span class='hi'>Rasburicase、Pegloticase</span>（預防化療 TLS 可用 Allopurinol 或 Uricase）<br>• <strong>促排泄</strong>：<span class='hi'>Probenecid</span>（抑尿酸再吸收；併 Penicillin 提效；注意結石與 Sulfonamides 如 Acetazolamide/Furosemide/Thiazides 交互作用）、<strong>Oxaprozin</strong>（NSAIDs 促排泄）<br>• <strong>急性止痛</strong>：<span class='hi'>Colchicine</span>（干擾微管結合）＋ <strong>NSAIDs</strong>（Indomethacin、Naproxen、Sulindac）± <strong>Glucocorticoids</strong>", tx: true }
      ]
    }
  ]
);
