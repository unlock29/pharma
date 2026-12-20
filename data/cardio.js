window.registerPharmaUnit(
  {
    id: "cardio",
    name: "心臟科用藥",
    en: "Cardiovascular Pharmacology",
    icon: "❤️",
    color: "#DC2626",
    subs: [
      { id: "diuretics", name: "利尿劑", color: "#0284C7" },
      { id: "antihypertensive", name: "降血壓藥物", color: "#DC2626" },
      { id: "angina", name: "心絞痛用藥", color: "#EA580C" },
      { id: "heart_failure", name: "心衰竭用藥", color: "#BE123C" },
      { id: "antiarrhythmic", name: "抗心律不整藥物", color: "#7C3AED" },
      { id: "lipid", name: "降血脂藥", color: "#0D9488" }
    ]
  },
  [
    // ==================== 利尿劑 ====================
    {
      id: "cv-diu-1", sub: "diuretics",
      title: "利尿劑（上）：CAi・Loop・Thiazide",
      sci: "Acetazolamide / Furosemide / Ethacrynic acid / Hydrochlorothiazide",
      prompt: "各作用腎小管部位、降血鈣 vs 升血鈣、酸中毒 vs 鹼中毒、耳毒性與痛風",
      fields: [
        { l: "近曲小管 — 碳酸酐酶抑制劑：Acetazolamide", v: "抑 CA → Na⁺/H⁺ 交換↓、減少 HCO₃⁻ 再吸收（磺胺類過敏）。<br>適應症：① <span class='hi'>青光眼</span> ② <span class='hi'>鹼化尿液</span> ③ <span class='hi'>高山症（預防水腫）</span>。<br>副作用：高血氯、<span class='hi'>代謝性酸中毒</span>、<span class='hi'>腎結石</span>（Acid 都在裡面→流出來鹼性尿）" },
        { l: "亨利氏環厚上升支 — Loop（效力最強）", v: "<span class='hi'>Furosemide</span>、Bumetanide、Torsemide、<strong>Ethacrynic acid</strong>（唯一非磺胺）。<br>機轉：抑 <span class='hi'>NKCC2</span> → 尿中 NaCl↑↑、K⁺↑、<span class='hi'>Ca²⁺↑、Mg²⁺↑</span>。<br>適應症：① <span class='hi'>急性肺水腫首選 (106-2)</span> ② <span class='hi'>急性高血鈣/高血鉀 (108-1)</span> ③ 急性腎衰竭 ④ 嚴重心衰竭。<br>副作用：鹼中毒、高尿酸(痛風)、<span class='hi'>低血鎂/鈣</span>、<span class='hi'>耳/腎毒性（尤併 Aminoglycoside）</span>" },
        { l: "遠曲小管 — Thiazide（HCTZ / Chlorothiazide）", v: "機轉：抑 <span class='hi'>Na⁺/Cl⁻ co-transporter (108-2)</span> → 尿中 NaCl↑、K⁺↑、<span class='hi'>Ca²⁺↓（升血鈣）</span>、周邊血管阻力↓。<br>適應症：① <span class='hi'>高血壓首選</span> ② 心衰竭 ③ <span class='hi'>腎結石（高尿鈣）</span> ④ <span class='hi'>腎因性尿崩症</span>。<br>副作用：鹼中毒、<span class='hi'>高尿酸(痛風)、高血鈣、高血糖（糖尿病不可用）、高血脂</span>、低血壓（口訣：泰山/蝦子，除了 Na⁺/K⁺ 其他都變高）" }
      ]
    },
    {
      id: "cv-diu-2", sub: "diuretics",
      title: "利尿劑（下）：保鉀型・滲透型・ADH 拮抗 ＆ 血鈣/血鈉統整",
      sci: "Spironolactone / Eplerenone / Amiloride / Mannitol / Conivaptan / Tolvaptan",
      prompt: "肝硬化水腫、男性女乳症、直接阻斷 ENaC、降腦壓、血鈣血鈉變化速記",
      fields: [
        { l: "集尿管 — 保鉀型利尿劑（皆致高血鉀酸中毒）", v: "• <span class='hi'>Spironolactone、Eplerenone</span>（醛固酮受體拮抗劑）：抑留鈉排鉀→血 K⁺↑ (107-1)；治續發性高醛固酮、代償低血鉀、<span class='hi'>肝硬化病人水腫 (106-2)</span>；副作用：<span class='hi'>男性女乳症（Eplerenone 較無 106-1）</span><br>• <span class='hi'>Amiloride、Triamterene</span>：<span class='hi'>直接阻斷 ENaC</span>，代償低血鉀" },
        { l: "滲透型 — Mannitol ＆ ADH 拮抗劑", v: "• <strong>Mannitol</strong>：滲透壓利尿（起初低血鈉，再高血鈉）；治腎衰竭維持尿量、<span class='hi'>顱內壓升高、青光眼</span>；副作用：高血鈉、水腫<br>• <strong>Conivaptan (V1a/V2)、Tolvaptan (V2)、Demeclocycline</strong>：減少水分再吸收、血 Na⁺↑；治低血鈉、SIADH" },
        { l: "血鈣 / 血鈉速記小整理（必考！）", v: "• <strong>降血鈣</strong>：<span class='hi'>Loop</span>　｜　<strong>升血鈣</strong>：<span class='hi'>Thiazides</span><br>• <strong>降血鈉</strong>：<span class='hi'>Aldosterone blocker</span>　｜　<strong>升血鈉</strong>：<span class='hi'>ADH blocker</span>" }
      ]
    },

    // ==================== 降血壓 ====================
    {
      id: "cv-htn-1", sub: "antihypertensive",
      title: "降血壓（上）：ABCD（利尿・β-blocker・RAAS・CCB）",
      sci: "ACEI (-pril) / ARB (-sartan) / Aliskiren / DHP & Non-DHP CCB",
      prompt: "RAAS 孕婦禁忌與乾咳、-kiren→ACEI→ARB 順序、DHP vs Non-DHP CCB",
      fields: [
        { l: "ABCD 原則 ＆ β-blocker", v: "• ABCD：ACEI/ARB、β-blocker、CCB、Diuretics（保鉀利尿＋β-blocker＋RAAS-i 併用注意<span class='hi'>高血鉀</span>）<br>• <strong>β-blocker</strong>：作用於 JG cell (β1) ↓renin；禁忌：氣喘 (β2)、心臟功能不全" },
        { l: "RAAS 抑制劑（孕婦皆不可用、皆高血鉀、降腎過濾）", v: "• <span class='hi'>ACEI (-pril)</span>：Ang II↓、Bradykinin↑；治高血壓、心衰竭、<span class='hi'>糖尿病腎病變</span>；副作用：<span class='hi'>乾咳、血管性水腫</span>（因 Bradykinin）<br>• <span class='hi'>ARB (-sartan；Saralasin partial agonist)</span>：阻斷 <span class='hi'>AT1 receptor</span>；治高血壓、心衰竭（無乾咳）<br>• <strong>Renin inhibitor — Aliskiren</strong>：抑制最上游 renin；治高血壓" },
        { l: "CCB（DHP vs Non-DHP）", v: "• <strong>DHP（Amlodipine、Nifedipine）</strong>：<span class='hi'>主要舒張血管（對血管親和性高）</span>；副作用：便祕、頭痛、低血壓<br>• <strong>Non-DHP（Verapamil、Diltiazem、Bepridil）</strong>：舒張冠狀動脈＋<span class='hi'>抑制心臟</span>" }
      ]
    },
    {
      id: "cv-htn-2", sub: "antihypertensive",
      title: "降血壓（下）：血管擴張劑 ＆ 交感神經抑制藥",
      sci: "Minoxidil / Diazoxide / Hydralazine / Nitroprusside / Fenoldopam / Methyldopa",
      prompt: "KATP 開啟兩藥副作用、紅斑性狼瘡、Cyanide 中毒、孕婦高血壓首選",
      fields: [
        { l: "KATP 通道開啟劑（過極化→舒張血管、抑 insulin）", v: "• <span class='hi'>Minoxidil</span>：擴張小動脈；副作用：<span class='hi'>多毛症 → 治雄性禿（落建）</span><br>• <span class='hi'>Diazoxide</span>：副作用：<span class='hi'>高血糖 → 治 insulinoma 之低血糖</span>" },
        { l: "cGMP 路徑・D1・α1・PDE5", v: "• <span class='hi'>Hydralazine</span> (非 NO→cGMP↑ 109-1)：擴小動脈；副作用：<span class='hi'>紅斑性狼瘡</span><br>• <span class='hi'>Nitroprusside</span> (NO→cGMP↑ 109-1)：同時擴動、靜脈（急症用）；副作用：<span class='hi'>Cyanide 中毒</span>；禁忌：冠狀動脈竊血症<br>• <strong>Fenoldopam</strong> (D1 agonist)：增腎血流，用於術後高血壓<br>• <strong>α1-blocker (-osin)</strong>：併治 BPH，初劑量暈厥｜<strong>PDE5i (Sildenafil, Vardenafil)</strong>：治陽痿" },
        { l: "交感神經抑制藥", v: "• <strong>α2 agonist</strong>：<span class='hi'>Clonidine</span>（鎮靜副作用）、<span class='hi'>Methyldopa（孕婦高血壓）</span><br>• <strong>神經節阻斷 — Trimethaphan</strong>：僅緊急用（手術引起之惡性高壓）<br>• <strong>節後抑制</strong>：Guanethidine（抑小泡釋放 NE）、Reserpine（促小泡排空）" }
      ]
    },

    // ==================== 心絞痛 ====================
    {
      id: "cv-ang-1", sub: "angina",
      title: "心絞痛用藥（Nitrates・β-blocker・CCB・Ranolazine・Ivabradine）",
      sci: "Nitroglycerin / Ranolazine / Ivabradine / Molsidomine",
      prompt: "變異型心絞痛忌用藥、Nitrate 耐受性、Late Na+、Funny current (If)",
      fields: [
        { l: "三型心絞痛原則", v: "• 穩定型：三種皆可｜不穩定型：需抗血小板藥<br>• <span class='hi'>變異型 (Prinzmetal's，冠狀動脈痙攣)</span>：用 Nitrates 或 CCB（<span class='hi'>β-blocker 無效</span>）" },
        { l: "Nitrates / β-blocker / CCB", v: "• <span class='hi'>Nitrates (Nitroglycerin / Amyl nitrite)</span>：NO→cGMP↑→myosin 去磷酸化；擴靜脈降 preload、擴冠狀動脈；注意 <span class='hi'>Tolerance（每日停用 10–12hr）</span>、<span class='hi'>禁併 Sildenafil</span>、First pass 強（舌下/貼片/吸入）、揮發存玻璃瓶；副作用：頭痛、姿態性低血壓、反射性心搏過速（併 β-blocker）<br>• <strong>β-blocker</strong>：抑 β1 降需氧量；變異型與 ISA 類不適用，不可突停<br>• <strong>CCB</strong>：短效 Nifedipine 致代償心搏過速 → <span class='hi'>禁用於冠狀動脈疾病 (109-1)</span>" },
        { l: "新型心絞痛藥物（必考！）", v: "• <span class='hi'>Ranolazine</span>：<span class='hi'>抑制 Late Na⁺ current（抑 Na 減 Ca）(106-2)</span>，穩定型心絞痛首選，對血壓心率影響小<br>• <span class='hi'>Ivabradine (107-2)</span>：選擇性阻斷 SA node <span class='hi'>funny sodium current (If)</span>，減緩心跳不影響收縮力<br>• <strong>Molsidomine (109-2)</strong>：prodrug，代謝物 <span class='hi'>SIN-1 釋出 NO</span> → cGMP↑，機轉同 nitrate" }
      ]
    },

    // ==================== 心衰竭 ====================
    {
      id: "cv-hf-1", sub: "heart_failure",
      title: "心衰竭用藥（含四種專用 β-blocker・ARNI・強心劑）",
      sci: "Bisoprolol / Carvedilol / Nesiritide / Sacubitril / Digoxin / Milrinone",
      prompt: "心衰竭只能用哪四種 β-blocker？ARNI 組成？Digoxin 機轉、中毒誘因與解毒禁忌",
      fields: [
        { l: "原則與專用四種 β-blocker", v: "• 原則：降血壓藥（除 CCB、Renin-i）＋強心劑；Aldosterone-R antagonist 改善存活率(remodeling)<br>• <span class='hi'>心衰竭只能用這四種 β-blocker</span>：<strong>Bisoprolol、Carvedilol (β1+α1)、Metoprolol、Nebivolol</strong>（口訣：卡文 Carve- 內壁 Nebi- 必收 Biso- metal Meto-）" },
        { l: "血管擴張・BNP・ARNI", v: "• <strong>Nesiritide</strong>：<span class='hi'>BNP 類似物 (109-2)</span>，增血管平滑肌 cGMP (107-2)<br>• <span class='hi'>Sacubitril (109-2)</span>：抑制 <span class='hi'>Neprilysin → BNP↑</span>；與 ARB 併用成 <span class='hi'>ARNI (Valsartan + Sacubitril)</span> 治慢性心衰" },
        { l: "強心劑（Digoxin / β-agonist / PDE3i）＆ 急慢性原則", v: "• <span class='hi'>Digoxin</span>：<span class='hi'>抑 Na⁺/K⁺ ATPase → 胞內 Na⁺↑ → 抑 NCX → 胞內 Ca²⁺↑</span> → 收縮↑、迷走↑→HR↓。脂溶/半衰：Digitoxin &gt; Digoxin &gt; Ouabain。<span class='hi'>TI 小易中毒（低鉀、高鈣、低鎂、腎差）</span>；解毒：①緩慢補 K⁺ ②毛地黃抗體 ③Lidocaine/Phenytoin/Procainamide；<span class='hi'>禁用 Quinidine 解毒</span>（降腎排泄）<br>• <strong>Dobutamine / Dopamine</strong>（β1→cAMP↑）；<strong>Amrinone / Milrinone</strong>（<span class='hi'>抑 PDE3</span>→cAMP↑，強心＋擴張）<br>• <strong>治急性</strong>：Furosemide、Nitroprusside/NTG/Nesiritide、Dobutamine/Bipyridines（不可用 Digoxin）", tx: true }
      ]
    },

    // ==================== 抗心律不整 ====================
    {
      id: "cv-arr-1", sub: "antiarrhythmic",
      title: "抗心律不整 Class I（Na⁺ 通道阻斷：IA / IB / IC）",
      sci: "Quinidine / Procainamide / Lidocaine / Mexiletine / Flecainide / Propafenone",
      prompt: "Phase 0 與 QT 變化比較、金雞納/Lupus、治毛地黃中毒、Brugada 禁忌",
      fields: [
        { l: "Class I 通則（Use-dependent，多具負性收縮力）", v: "• <strong>IA</strong>（中抑 Phase 0；Phase 3 ＆ QT <span class='hi'>延長</span>；可能 <span class='hi'>Torsades de pointes</span>）<br>• <strong>IB</strong>（弱抑 Phase 0；Phase 3 ＆ QT <span class='hi'>縮短</span>；無負性收縮力）<br>• <strong>IC</strong>（強抑 Phase 0；Phase 3 ＆ QT <span class='hi'>不變</span>）" },
        { l: "Class IA（Quinidine / Procainamide / Disopyramide）", v: "• <span class='hi'>Quinidine</span>：同時阻斷 α、M (Atropine-like)、Na⁺、K⁺；副作用：<span class='hi'>金雞納中毒 (頭暈耳鳴)</span>、腸胃、<span class='hi'>骨骼肌鬆弛</span><br>• <span class='hi'>Procainamide</span>：Ganglion block 擴血管；代謝物 NAPA 具 Class III 活性；較無 Atropine-like ＆ 肌鬆；副作用：<span class='hi'>Lupus-like syndrome (108-1)</span>" },
        { l: "Class IB ＆ Class IC", v: "• <strong>IB — <span class='hi'>Lidocaine</span></strong>：<span class='hi'>治 Digitalis 或 MI 引起之心律不整</span>，結合分離最快、高 TI 安全，IV 給藥<br>• <strong>IB — Mexiletine</strong>（似 Lidocaine 可口服；<span class='hi'>Brugada syndrome 易誘發心律不整</span>）、Tocainide (肺毒性)、Phenytoin (治毛地黃中毒)<br>• <strong>IC — Flecainide</strong> (效強)、<span class='hi'>Propafenone</span>（<span class='hi'>有 β-blocker 效果</span>）" }
      ]
    },
    {
      id: "cv-arr-2", sub: "antiarrhythmic",
      title: "抗心律不整 Class II / III / IV / V",
      sci: "Esmolol / Amiodarone / Dronedarone / Sotalol / Verapamil / Adenosine / Mg2+",
      prompt: "Amiodarone 四類兼具與肺/藍皮/甲狀腺毒性、半衰期最短 10 秒 PSVT 首選",
      fields: [
        { l: "Class II（β-blocker，抑 Phase 4，延長 PR）", v: "降 MI 後死亡率：Propranolol (109-1)、Metoprolol (β1 專一)、Pindolol (partial agonist)、<span class='hi'>Esmolol（超短效）</span>" },
        { l: "Class III（K⁺ 通道阻斷，延長 Phase 3 / QT，Reverse use-dependent）", v: "• <span class='hi'>Amiodarone</span>：<span class='hi'>同時具 Class I~IV</span>、含碘、<span class='hi'>不易引起 Torsades</span>、t1/2 &gt;50 天；副作用：<span class='hi'>角膜/藍皮膚沉積、肺纖維化、光敏感、甲亢或甲低（抑 T4→T3）</span><br>• <strong>Dronedarone</strong>：不含碘，較不影響甲狀腺<br>• <strong>Sotalol</strong>（含強力 β 阻斷，易 Torsades）、Bretylium (姿態低血壓)、Dofetilide、Ibutilide、Vernakalant" },
        { l: "Class IV (CCB) ＆ Class V", v: "• <strong>Class IV</strong>（Use-dependent，抑 SA/AV Phase 4、延長 PR）：Verapamil、Diltiazem、Bepridil<br>• <strong>Class V — <span class='hi'>Adenosine</span></strong>：Gi→cAMP↓ 抑 AV，<span class='hi'>PSVT 首選</span>，<span class='hi'>半衰期僅 10 秒（最短）</span>；臉潮紅/胸悶/呼吸急迫；茶與咖啡使其無效<br>• <strong>Class V — Mg²⁺</strong>：<span class='hi'>治毛地黃心律不整、Torsades de pointes</span>｜<strong>Digoxin</strong>：促迷走 AV block" }
      ]
    },

    // ==================== 降血脂 ====================
    {
      id: "cv-lip-1", sub: "lipid",
      title: "降血脂藥總整理（Statins / Niacin / Fibrates / Resins / Ezetimibe / PCSK9 / Mipomersen）",
      sci: "Statins / Niacin / Gemfibrozil / Cholestyramine / Ezetimibe / Evolocumab / Mipomersen",
      prompt: "降 LDL / 升 HDL / 降 TG 首選、橫紋肌溶解、NPC1L1、PCSK9、apo B-100",
      fields: [
        { l: "三大首選：Statins / Niacin / Fibrates", v: "• <span class='hi'>Statins（降 LDL 首選）</span>：抑 HMG-CoA reductase、↑肝臟 LDL-R；副作用：肝異常、<span class='hi'>肌肉病變（橫紋肌溶解）</span>、畸胎孕婦禁<br>• <span class='hi'>Niacin（升 HDL 首選）</span>：↓脂肪脂解(FFA↓→VLDL/LDL↓)、↓HDL 代謝；副作用：<span class='hi'>臉潮紅（Aspirin 治）</span>、急性肝炎、尿酸↑、血糖↑<br>• <span class='hi'>Fibrates（Gemfibrozil, Fenofibrate — 降 TG 首選）</span>：活化 <span class='hi'>PPAR-α</span> → 活化 LPL、HDL↑；副作用：膽結石、<span class='hi'>橫紋肌溶解</span>" },
        { l: "Resins ＆ Ezetimibe", v: "• <strong>Resins（Cholestyramine, Colestipol）</strong>：結合膽酸排出（腸肝循環↓→LDL-R↑），<span class='hi'>無降 TG 效果</span>；干擾 Vit. ADEK 與其他藥吸收<br>• <span class='hi'>Ezetimibe (107-2)(108-2)</span>：<span class='hi'>抑制小腸吸收膽固醇（抑 NPC1L1 蛋白）</span>，LDL↓、HDL 微升，與 Statin 併用效果好" },
        { l: "單株抗體 ＆ 反義寡核苷酸", v: "• <strong>Evolocumab、Alirocumab</strong>：<span class='hi'>抑制 PCSK9</span>，避免 LDL-R 被分解<br>• <strong>Mipomersen</strong>：<span class='hi'>抑制 apo B-100 (LDL-R 之 ligand) (108-2)</span>，降 LDL 治家族性高膽固醇血症" }
      ]
    }
  ]
);
