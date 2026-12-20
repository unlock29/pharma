window.registerPharmaUnit(
  {
    id: "heme_onc",
    name: "血液腫瘤科用藥",
    en: "Hematology, Immunology & Oncology",
    icon: "🩸",
    color: "#BE123C",
    subs: [
      { id: "coag", name: "抗凝血・抗血小板・抗出血・溶栓", color: "#DC2626" },
      { id: "anemia", name: "抗貧血 ＆ 促血小板藥物", color: "#EA580C" },
      { id: "immuno", name: "免疫抑制劑 ＆ 免疫增強劑", color: "#0D9488" },
      { id: "chemo_ccns", name: "抗癌療法縮寫 ＆ ① CCNS", color: "#7C3AED" },
      { id: "chemo_ccs", name: "② 抗癌藥物 CCS (S / G2 / M)", color: "#4F46E5" },
      { id: "targeted", name: "標靶治療 ＆ Immune Checkpoint", color: "#BE185D" }
    ]
  },
  [
    // ==================== 血液：抗凝血 / 抗血小板 / 抗出血 / 溶栓 ====================
    {
      id: "ho-cg-1", sub: "coag",
      title: "抗凝血：Heparin・LMWH・Direct Thrombin Inhibitors",
      sci: "HMWH / LMWH / Fondaparinux / Lepirudin / Argatroban / Dabigatran",
      prompt: "aPTT 監測、HIT 替代用藥、腎 vs 肝代謝區分、Protamine 與 Idarucizumab",
      fields: [
        { l: "Indirect Thrombin Inhibitors（接 Antithrombin III）", v: "• <span class='hi'>HMWH — Heparin (108-1)</span>：加速 AT-III 與 <span class='hi'>Xa ＆ IIa</span> 反應；監測 <span class='hi'>aPTT</span>；半衰短(2hr)；易發生 <span class='hi'>HIT</span>；IV 給藥、靜脈/肺栓塞首選、<span class='hi'>不易過胎盤(孕婦首選)</span>、肝排除；出血用 <span class='hi'>Protamine</span> 治<br>• <span class='hi'>LMWH（Enoxaparin, Dalteparin, Tinzaparin）</span>：主加速 <span class='hi'>Xa 反應 (106-2)</span>、較少 anti-IIa (109-1)→不延長 aPTT；可預測、較少出血與 HIT、半衰 4hr、生體可用率 90%、<span class='hi'>腎代謝</span><br>• <span class='hi'>Fondaparinux</span>：純抑 Xa (Foodpanda 10 Xa)、半衰 15hr、<span class='hi'>可用於 HIT</span>" },
        { l: "Direct Thrombin Inhibitors（可用於 HIT）", v: "與 Thrombin 結合抑活性（多為 IV）：<br>• <strong>Lepirudin</strong>：<span class='hi'>腎代謝</span><br>• <strong>Bivalirudin</strong>：肝代謝、亦抑血小板活化<br>• <span class='hi'>Argatroban (107-1)</span>：<span class='hi'>肝代謝、常用於腎功能不全之 HIT</span><br>• <span class='hi'>Dabigatran (NOACs)</span>：<span class='hi'>可口服、腎代謝</span>；解藥：<span class='hi'>Idarucizumab</span><br>• Ximelagatran / Melagatran：肝代謝，有肝毒性已下市" },
        { l: "口訣", v: "沒錢賴皮(Lepi-)只好割腎(腎代謝)做代幣(Dabi-) → 只有 Lepirudin 和 Dabigatran 是腎代謝，其他都是肝代謝！", mn: true }
      ]
    },
    {
      id: "ho-cg-2", sub: "coag",
      title: "抗凝血：Warfarin（含交互作用）＆ Direct Xa Inhibitors",
      sci: "Warfarin / Rivaroxaban / Apixaban",
      prompt: "Vit K epoxide reductase、PT 監測、抑制 vs 加強 Warfarin 清單",
      fields: [
        { l: "Warfarin（Vit. K Antagonist）", v: "• 機轉：似 Vit. K → <span class='hi'>抑制 Vit. K epoxide reductase (106-2)</span> → 凝血因子 <span class='hi'>2, 7, 9, 10、Protein C/S</span> 生成受限<br>• 藥動：口服吸收 100%、作用延遲 8~12hr(不用於緊急)、CYP450 代謝、監測 <span class='hi'>PT (Prothrombin time)</span><br>• 副作用與禁忌：出血風險高（解毒：補 Vit. K 效慢；血漿/凝血因子效快）、<span class='hi'>畸胎，孕婦禁</span>" },
        { l: "Warfarin 交互作用（必考！）", v: "• <strong>抑制 Warfarin（減效）</strong>：Barbiturates、Cholestyramine、Carbamazepine、Rifampin<br>• <strong>加強 Warfarin（增出血）</strong>：Cephalosporins (殺腸道產 Vit K 菌)、Fluconazole、Metronidazole、SMX、TMP、Amiodarone、Cimetidine、Disulfiram" },
        { l: "Direct Factor Xa Inhibitors (NOACs)", v: "<span class='hi'>Rivaroxaban、Apixaban</span>（Xaban 倒過來看＝ban Xa）：<span class='hi'>口服、腎代謝</span>、半衰期較 Warfarin 短、出血風險較抑 IIa 低" }
      ]
    },
    {
      id: "ho-cg-3", sub: "coag",
      title: "抗血小板藥物（Antiplatelets）",
      sci: "Aspirin / Ticlopidine / Clopidogrel / Abciximab / Dipyridamole / Cilostazol",
      prompt: "TXA2、ADP-R、GP IIb/IIIa、PDE 抑制劑與冠狀動脈竊血/白血球低下",
      fields: [
        { l: "抑制 TXA2 ＆ 抑制 ADP-R (P2Y-R，不可逆)", v: "• <span class='hi'>Aspirin</span>：不可逆抑 COX，低劑量(&lt;325mg)防 MI/栓塞中風；傷胃(可併食物)、小孩禁(Reye's)<br>• <strong>ADP-R 抑制（Prodrug 經 CYP450 活化）</strong>：<span class='hi'>Ticlopidine</span>（<span class='hi'>白血球下降、紫斑症 TTP</span>）、<span class='hi'>Clopidogrel</span>（副作用少，放支架前）、<strong>Prasugrel</strong>（藥效強、易出血）<br>※agranulocyte 三大藥：Clozapine、Thioamides、Ticlopidine" },
        { l: "阻斷 GP IIb/IIIa（干擾聚集 107-1，皆 IV）", v: "• <span class='hi'>Abciximab</span>：單株抗體、<span class='hi'>Vitronectin 拮抗劑 (109-2)</span><br>• <strong>Eptifibatide</strong>：Fibrinogen 類似物｜<strong>Tirofiban</strong>" },
        { l: "抑制 PDE（cAMP↑）", v: "• <span class='hi'>Dipyridamole</span>：亦抑 RBC 之 adenosine uptake，常併 Aspirin/Warfarin；核醫壓力測試；<span class='hi'>冠狀動脈竊血症</span>（三大藥：Nitroprusside、Isoflurane、Dipyridamole）<br>• <strong>Cilostazol</strong>：治<span class='hi'>間歇性跛行 (Intermittent claudication)</span>" },
        { l: "口訣", v: "• 在 ABCmart(Abci-) 裡 T 羅飛奔(Tirofiban)買鞋結果賣光 empty(Eptifibatide)<br>• GP 像 grape 吃前要洗：「還不(Ab-)洗洗(-cixi-)嗎(-mab)」", mn: true }
      ]
    },
    {
      id: "ho-cg-4", sub: "coag",
      title: "抗出血藥物 ＆ 血栓溶解劑（Thrombolytics）",
      sci: "Vit K / DDAVP / Aminocaproic / Tranexamic / Protamine / Streptokinase / tPA",
      prompt: "抗 tPA 兩藥、Protamine 抗 Heparin、AMI 6hr vs 中風 3hr 溶栓",
      fields: [
        { l: "抗出血藥物", v: "• <strong>Vit. K</strong>：抗 Warfarin（onset 慢，補血/凝血因子快）<br>• <span class='hi'>Desmopressin (DDAVP)</span>：V2 抗利尿、釋放凝血因子 8 ＆ vWF（Terlipressin：V1 血管收縮）<br>• <span class='hi'>Aminocaproic acid、Tranexamic acid</span>：<span class='hi'>抑制 plasminogen 活化（抗 tPA）(107-2)</span><br>• <strong>Protamine</strong>：抗 Heparin（離子態結合）" },
        { l: "血栓溶解劑（Plasminogen → Plasmin 溶 fibrin）", v: "用途：動靜脈血栓（<span class='hi'>AMI 於 6 小時內有效；急性缺血性中風於 3 小時內有效</span>）<br>• <strong>Streptokinase、Urokinase</strong>：出血、過敏（具外來抗原性）<br>• <span class='hi'>Alteplase (tPA)</span>：<span class='hi'>Fibrin selective</span>（作用於血栓中 fibrin 結合之 plasminogen）；副作用：出血" }
      ]
    },

    // ==================== 抗貧血 ＆ 血小板 ====================
    {
      id: "ho-an-1", sub: "anemia",
      title: "抗貧血藥物 ＆ 血小板生成促進劑",
      sci: "Iron / Folate / Vit B12 / EPO / Hydroxyurea / IL-11 / Romiplostim / Eltrombopag",
      prompt: "鐵吸收與螯合解毒、葉酸 vs B12 神經病變、EPO 藥效長短、鐮刀型貧血",
      fields: [
        { l: "鐵 (Iron) — 小球性貧血", v: "三價還原成二價才可吸收 (@十二指腸)；酸、Vit C 促吸收；體內以 <span class='hi'>Ferritin &amp; hemosiderin</span> 儲存。<br>• 口服二價鐵 (Ferrous-)；注射三價鐵 (Iron dextran / ferric gluconate / iron sucrose)<br>• 副作用：腸胃不適(最常見)、壞死性腸胃炎(小孩)、黑便、血鐵沉著症<br>• <span class='hi'>解毒螯合 (108-1)</span>：<span class='hi'>Deferoxamine (注射)、Deferasirox (口服 107-2)</span>" },
        { l: "葉酸 ＆ Vit. B12（巨母紅血球性貧血）", v: "• <strong>葉酸 Folic acid</strong>：DNA 合成，缺乏時<span class='hi'>無神經病變</span><br>• <strong>Cyanocobalamin (Vit. B12)</strong>：缺乏時<span class='hi'>有神經病變</span>" },
        { l: "EPO ＆ Hydroxyurea", v: "• <strong>Erythropoietin</strong>：腎臟缺氧分泌；藥效由短到長 (EDM 電音)：<span class='hi'>Epoetin α &lt; Darbepoetin α &lt; Methoxy PEG epoetin β</span>；副作用：高血壓、血栓<br>• <span class='hi'>Hydroxyurea</span>：增加 HbF → <span class='hi'>治鐮刀型貧血</span>；抑 Ribonucleotide Reductase (抑 DNA Pyrimidine 合成)；副作用：骨髓抑制、掉髮、畸胎" },
        { l: "促血小板生成（治嚴重 Thrombocytopenia）", v: "• <strong>IL-11 (Oprelvekin)</strong>：促血小板生成<br>• <strong>Romiplostim (皮下) / Eltrombopag (口服)</strong>：TPO-R (Mpl) agonist；慢性肝病可能門靜脈栓塞（Eltrombopag 具肝毒性，C 肝需監控肝功能）" }
      ]
    },

    // ==================== 免疫治療藥物 ====================
    {
      id: "ho-im-1", sub: "immuno",
      title: "免疫抑制劑①：細胞質（Calcineurin / mTOR）＆ 細胞核",
      sci: "Cyclosporine / Tacrolimus / Sirolimus / Azathioprine / MMF / Leflunomide",
      prompt: "無骨髓抑制者、Cyclophilin vs FKBP12、心臟支架、6-MP/XO、DHODH",
      fields: [
        { l: "Calcineurin Inhibitors（無骨髓抑制，IL-2↓）", v: "• <span class='hi'>Cyclosporine (109-1)</span>：接 <span class='hi'>Cyclophilin</span> → 抑 Calcineurin；CYP3A4 代謝、膽道排；副作用：<span class='hi'>腎/肝/神經毒性、三高+高血鉀、多毛、牙齦增生</span><br>• <span class='hi'>Tacrolimus (FK506)</span>：接 <span class='hi'>FKBP12</span> → 抑 Calcineurin；GVHD 標準藥；CYP3A4、糞排；<span class='hi'>無肝毒性</span>，神經毒性較重，亦有三高/高血鉀/多毛/牙齦增生" },
        { l: "mTOR Inhibitors（接 FKBP12，抑細胞週期）", v: "• <span class='hi'>Sirolimus (rapamycin)</span>：抑 mTOR (106-1)；<span class='hi'>預防血管內皮增生（心臟支架可用 108-2）</span>、只能口服；<span class='hi'>骨髓抑制</span>、肝毒性、高血脂、腎毒性較低；併 Tacrolimus 易尿毒溶血；可和 Cyclosporine <span class='hi'>間隔 4 小時服用 (109-2)</span><br>• <strong>Everolimus、Temsirolimus</strong> (治腎細胞瘤)：生體可用率較高" },
        { l: "細胞核 Antimetabolites（皆骨髓抑制）＆ 類固醇", v: "• <strong>Azathioprine</strong>：轉 6-MP 干擾嘌呤合成；不穿胎盤懷孕可用；<span class='hi'>不可與 Allopurinol 併用</span><br>• <strong>Mycophenolate mofetil (MMF)</strong>：<span class='hi'>抑 IMP dehydrogenase (IMP→GMP)</span>；腎不佳替代 Calcineurin-i；GI 副作用<br>• <strong>Cyclophosphamide</strong>：烷化 DNA，出血性膀胱炎用 <span class='hi'>Mesna</span> 解<br>• <span class='hi'>Leflunomide / Teriflunomide</span>：<span class='hi'>抑 dihydroorotate dehydrogenase (DHODH，嘧啶 UMP 合成) (107-2)</span>，致畸胎、半衰長<br>• <strong>Glucocorticoid (109-2)</strong>：誘發 lipocortin 抑 PLA2；抑嗜中性球進組織→<span class='hi'>血中 Neutrophil↑</span>" }
      ]
    },
    {
      id: "ho-im-2", sub: "immuno",
      title: "免疫抑制劑②：細胞膜單株抗體（上）— CD25 / B7 / IL-1 / TNF-α",
      sci: "Basiliximab / Abatacept / Alefacept / Anakinra / Thalidomide / Anti-TNF-α",
      prompt: "anti-CD25、擬 CTLA-4、海豹肢、五大 TNF-α 抑制劑與口訣",
      fields: [
        { l: "上游與共刺激阻斷", v: "• <strong>ATG / ALG</strong>：抑制最上游，副作用重少用<br>• <strong>Basiliximab、Daclizumab</strong>：<span class='hi'>Anti-CD25 (IL-2R)</span>（B 效力＝D 的 10 倍，只有腸胃副作用；口訣：大顆粒巴西梨 25 元）<br>• <span class='hi'>Abatacept</span>：擬 CTLA-4，接 APC 之 <span class='hi'>CD80/86</span>（踩煞車），治 RA/JIA（跳 tabata 體重 86→80）<br>• <strong>Alefacept</strong>：擬 LFA-3 阻擋與 T 細胞 CD2 結合（關油門），治斑塊型牛皮癬" },
        { l: "IL-1 / Thalidomide / TNF-α", v: "• <span class='hi'>Anakinra</span>：<span class='hi'>Anti-IL-1R</span> 阻斷 NF-κB，治 RA<br>• <span class='hi'>Thalidomide</span>（Lenalidomide、Pomalidomide 較少畸胎）：抑 TNF-α/IL-6/10/12、促 T cell；治 multiple myeloma；副作用：<span class='hi'>畸胎、抗血管新生→海豹肢</span><br>• <span class='hi'>五大 TNF-α 抑制劑 (106-1)</span>：<strong>Infliximab、Adalimumab、Golimumab、Etanercept、Certolizumab pegol</strong> → 治 RA、AS、Crohn's disease" },
        { l: "TNF-α 口訣", v: "一個攤位(Etan-)，幫狗(Go-)洗頭(Certo-)，來了一隻阿達(Ada-)，隨便應付(Inf-)就好", mn: true }
      ]
    },
    {
      id: "ho-im-3", sub: "immuno",
      title: "免疫抑制劑③：單株抗體（下）＆ 免疫增強劑",
      sci: "Rituximab / Omalizumab / Tofacitinib / Fingolimod / IFN / G-CSF / Plerixafor",
      prompt: "anti-CD20/IgE/α4/IL-5/6/12-23/17、JAK、S1P、IFN-α/β/γ 與幹細胞動員",
      fields: [
        { l: "必考單株抗體＆小分子（受體→適應症）", v: "• <strong>Alemtuzumab</strong>：anti-CD52 → CML、MS、減 GVHD<br>• <span class='hi'>Natalizumab / Vedolizumab</span>：<span class='hi'>anti-α4 integrin</span> → Multiple Sclerosis<br>• <strong>Omalizumab</strong>：Anti-IgE → Chronic asthma<br>• <strong>Rituximab / Ofatumumab</strong>：anti-CD20 (B cell) → Non-Hodgkin's lymphoma<br>• <span class='hi'>Tofacitinib</span>：<span class='hi'>JAK inhibitor</span> → RA（頭髮 Tofa- 最香是 JK）<br>• <strong>Belimumab</strong>：Anti-BAFF｜<strong>Canakinumab</strong>：Anti-IL-1β (CAPS)｜<strong>Rilonacept</strong>：IL-1i (CAPS)<br>• <span class='hi'>Mepolizumab</span>：Anti-IL-5 → (IV)嚴重嗜伊紅性氣喘｜<strong>Efalizumab</strong>：Anti-CD11a → (IM)乾癬<br>• <strong>Tocilizumab</strong>：Anti-IL-6 → RA、巨細胞動脈炎｜<strong>Ustekinumab</strong>：Anti-IL-12,23 → 斑塊型乾癬<br>• <strong>Secukinumab / Ixekizumab / Brodalumab</strong>：Anti-IL-17｜<strong>Denosumab</strong>：Anti-RANKL (骨鬆)｜<strong>Palivizumab</strong>：Anti-RSV<br>• <strong>Fingolimod (FH)</strong>：口服 <span class='hi'>S1P 受體調節劑</span> → 淋巴細胞留在淋巴結/胸腺 → 治 MS" },
        { l: "② 免疫增強劑 (109-2)", v: "• <strong>IFN-α</strong>：治病毒(B/C肝)、腫瘤（副作用：精神疾病；接 PEG 延長半衰）<br>• <strong>IFN-β</strong>：治多發性硬化症｜<span class='hi'>IFN-γ (最強)</span>：治慢性肉芽腫<br>• <strong>IL-2 (Aldesleukin)</strong>：治腎細胞癌、黑色素瘤｜<strong>Ipilimumab</strong>：Anti-CTLA-4 → 黑色素瘤<br>• <span class='hi'>Filgrastim (G-CSF)</span>：化療後嗜中性球↑，配合 <span class='hi'>Plerixafor (CXCR4 inhibitor)</span> 穩定造血幹細胞 (108-2)<br>• <span class='hi'>Sargramostim (GM-CSF)</span>：骨髓移植後嗜中性球/顆粒球/巨噬細胞↑（副作用較大）<br>• <span class='hi'>Levamisole</span>：原為抗蟲藥，後發現可促淋巴球" }
      ]
    },

    // ==================== 抗癌藥物：療法縮寫 ＆ CCNS ====================
    {
      id: "ho-ccns-1", sub: "chemo_ccns",
      title: "抗癌療法縮寫 ＆ ① CCNS：Alkylating Agents",
      sci: "ABVD / BEP / CHOP / FOLFOX / MOPP / CMF / CAF & Alkylating Agents",
      prompt: "七大化療處方縮寫、Mesna 解膀胱炎、過 BBB 腦癌、Busulfan Lung、MAOI",
      fields: [
        { l: "七大必背療法縮寫", v: "• <span class='hi'>ABVD</span> (Hodgkin's)：Doxorubicin(Adriamycin)、Bleomycin、Vinblastine、Dacarbazine<br>• <strong>BEP</strong> (Germ cell)：Bleomycin、Etoposide、Cisplatin<br>• <strong>CHOP</strong> (Non-Hodgkin's)：Cyclophosphamide、Hydroxydaunorubicin(Doxo)、Vincristine(Oncovin)、Prednisone<br>• <strong>FOLFOX</strong> (轉移大腸癌)：Folinic acid(leucovorin)、5-FU、Oxaliplatin<br>• <strong>MOPP</strong> (HL/NHL/腦瘤)：Mechlorethamine、Vincristine、Procarbazine、Prednisone<br>• <strong>CMF / CAF</strong> (乳癌)：Cyclophosphamide + (MTX 或 Doxo) + 5-FU" },
        { l: "Alkylating Agents (CCNS，與 DNA 鳥嘌呤 G 共價結合)", v: "• <strong>Nitrogen mustard</strong>：Mechlorethamine、<span class='hi'>Cyclophosphamide</span>、Ifosfamide → 腎/泌尿毒性、<span class='hi'>出血性膀胱炎 → Mesna 解</span><br>• <strong>Nitrosoureas</strong>：Carmustine (BCNU)、Lomustine (CCNU)（脂溶高<span class='hi'>過 BBB 治腦癌</span>）；Streptozocin（治胰島細胞胰臟癌）<br>• <strong>Alkyl sulfonates</strong>：<span class='hi'>Busulfan</span> → <span class='hi'>肺纖維化 (Busulfan Lung)</span>；GST↑易抗藥<br>• <strong>Platinum</strong>：<span class='hi'>Cisplatin</span>（<span class='hi'>腎毒性、神經毒性</span>）、Carboplatin（副作用低）、Oxaliplatin<br>• <strong>Procarbazine</strong>：代謝物具 <span class='hi'>MAOI 作用</span>（禁 tyramine 食物防高血壓）、併酒精致 disulfiram-like reaction" }
      ]
    },
    {
      id: "ho-ccns-2", sub: "chemo_ccns",
      title: "① CCNS：Antitumor Antibiotics（蔥環黴素小紅莓）",
      sci: "Doxorubicin / Daunorubicin / Mitoxantrone / Idarubicin",
      prompt: "心臟毒性、外滲冰敷、Mitoxantrone 比較、Bleomycin 例外",
      fields: [
        { l: "機轉與例外", v: "結構大，嵌入 DNA 阻斷 DNA/RNA 合成（亦產自由基、抑 Topo II）。<br>※<span class='hi'>例外：Bleomycin (peptide 結構) 為 CCS [G2 phase]</span>" },
        { l: "Anthracyclines（蔥環黴素 / 小紅莓）", v: "• <span class='hi'>Doxorubicin (Adriamycin / Hydroxydaunorubicin) (106-1)</span>、Daunorubicin、Idarubicin<br>• 副作用：<span class='hi'>心肌病變（心臟毒性）</span>；不可周邊靜脈打，若<span class='hi'>外滲皮膚壞死 → 冰敷治</span>（辨：Vinca 外滲是熱敷！）<br>• <strong>Mitoxantrone（小藍莓）</strong>：心肌毒性較 Doxorubicin 低，副作用少" },
        { l: "口訣", v: "紅傘(anthra-)、小紅莓、ruby(-rubicin)、心臟毒性都是紅的！", mn: true }
      ]
    },

    // ==================== 抗癌藥物：CCS ====================
    {
      id: "ho-ccs-1", sub: "chemo_ccs",
      title: "② CCS (S 期)：Antimetabolites（葉酸 / 嘧啶 / 嘌呤）",
      sci: "MTX / Pemetrexed / 5-FU / Capecitabine / Ara-C / Gemcitabine / 6-MP",
      prompt: "Leucovorin 救援、5-FdUMP 抑 TS、Cytarabine CNS 毒性、6-MP 與 Allopurinol",
      fields: [
        { l: "葉酸拮抗劑", v: "• <span class='hi'>Methotrexate (MTX) (108-1)</span>：① <span class='hi'>抑 DHFR</span>（FH2 無法轉 FH4，cf. TMP）② 併 <span class='hi'>Leucovorin</span> 降毒性 ③ 避免併 Penicillin、NSAIDs（抑 MTX 腎小管分泌）<br>• <strong>Pemetrexed</strong>：抑 DHFR ＆ <span class='hi'>主抑 thymidylate synthase (TS)</span>；用 Vit B12 減毒性" },
        { l: "嘧啶拮抗劑", v: "• <span class='hi'>5-Fluorouracil (5-FU)</span>：只能 IV；Prodrug 轉 <span class='hi'>5-FdUMP</span> 與 TS ＆ N5,10-methylene-FH4 成三合體抑 DNA 合成；另轉 5-FUTP 嵌 RNA<br>• <strong>Capecitabine</strong>：可口服，在肝/腫瘤轉成 5-FU<br>• <strong>Cytarabine (Ara-C)</strong>（CNS 損傷）、<strong>Gemcitabine</strong>：似 Cytosine，抑 DNA polymerase" },
        { l: "嘌呤拮抗劑 — 6-Mercaptopurine (6-MP)", v: "經 HGPRT 轉偽核苷酸 thio-IMP (TIMP)。<br><span class='hi'>併 Allopurinol（抑 XO）會降 6-MP 代謝，濃度上升毒性大增 (109-1)</span>" },
        { l: "口訣", v: "我付(5-FU)卡比(Cape-)錢，再塞他(Cytar-)寶石(Gem-)，保守秘(嘧啶)密", mn: true }
      ]
    },
    {
      id: "ho-ccs-2", sub: "chemo_ccs",
      title: "② CCS (G2 期 ＆ M 期)：Topo I/II・Bleomycin・微管藥物",
      sci: "Irinotecan / Etoposide / Bleomycin / Vinca Alkaloids / Taxanes / Ixabepilone / Eribulin",
      prompt: "Irinotecan 腹瀉、Bleomycin 肺纖維化、Vinca 抑聚合(熱敷) vs Taxanes 抑分離",
      fields: [
        { l: "G2 期藥物", v: "• <strong>Camptothecins（Topo I inhibitor，拆一股接一股）</strong>：Irinotecan、Topotecan → <span class='hi'>急性膽鹼性症候群 (Atropine 治)、腹瀉 (Loperamide 治)</span><br>• <strong>Topo II inhibitor（拆兩股接兩股）</strong>：Etoposide（骨髓抑制）；Anthracycline（CCNS，心臟毒性）<br>• <span class='hi'>Bleomycin</span> (Peptide，破壞 DNA)：<span class='hi'>Bleomycin lung 肺纖維化</span>、皮膚毒性" },
        { l: "M 期藥物（Antimicrotubule agents）", v: "• <strong>Vinca alkaloids 長春花鹼（Vinblastine / Vincristine / Vinorelbine）</strong>：<span class='hi'>抑制微小管聚合</span>（V 兩端分開聚不起來）；副作用：神經毒性（感覺異常）；外滲皮膚壞死 → <span class='hi'>熱敷治</span>（-cristine 最毒）<br>• <span class='hi'>Taxanes 紫杉醇（Paclitaxel / Docetaxel）</span>：<span class='hi'>抑制微小管分離 (107-2)</span>；神經毒性；Paclitaxel 易過敏、Docetaxel 易骨髓抑制/水腫<br>• <strong>Ixabepilone</strong> (Epothilone B，同 Taxanes 穩微管/原表註抑聚合)、<strong>Eribulin</strong> (抑微管功能 G2-M)" }
      ]
    },

    // ==================== 標靶治療 ＆ Immune Checkpoint ====================
    {
      id: "ho-tg-1", sub: "targeted",
      title: "標靶治療藥物（EGFR / HER2 / VEGF / Bcr-Abl）",
      sci: "Cetuximab / Gefitinib / Trastuzumab / Lapatinib / Bevacizumab / Sunitinib / Imatinib",
      prompt: "細胞外單株抗體 vs 細胞內 TKI、K-ras/T790M、心臟收縮下降、腸穿孔、費城染色體",
      fields: [
        { l: "EGFR（青春痘臉/上軀幹、腹瀉）", v: "• <strong>胞外</strong>：Cetuximab、Panitumumab、Necitumumab → 大腸癌（<span class='hi'>K-ras 突變無效</span>）、頭頸鱗狀細胞癌首選<br>• <strong>胞內</strong>：Gefitinib、Erlotinib → 肺癌（<span class='hi'>T790M 無效、Exon 19 del &amp; L858R 有效</span>）" },
        { l: "HER2/neu（乳癌）", v: "• <strong>胞外</strong>：Pertuzumab、Trastuzumab → 乳癌 (HER2+)，副作用：<span class='hi'>可回復性心臟收縮功能下降</span><br>• <strong>胞內</strong>：<span class='hi'>Lapatinib (109-2)</span> → <span class='hi'>HER2 與 EGFR 都可抑制</span>" },
        { l: "VEGF（高血壓、蛋白尿、傷口癒合差、出血/血栓）", v: "• <strong>胞外</strong>：<span class='hi'>Bevacizumab (106-2)(109-2)</span>、Ramucirumab → NSCLC、大腸癌、腎癌、腦癌(GBM)；<span class='hi'>腸穿孔、不可術後立即投藥</span><br>• <strong>胞內</strong>：<span class='hi'>Sunitinib (108-2)</span>（腎細胞癌、GIST）、Sorafenib（腎細胞癌、肝癌、黑色素瘤）" },
        { l: "Protein Tyrosine Kinase（Bcr-Abl 費城染色體）", v: "<strong>Imatinib、Dasatinib、Nilotinib</strong> → <span class='hi'>CML</span>，肝 CYP3A4 代謝；副作用：腸胃、體液滯留" },
        { l: "口訣", v: "• VEGF：拉姆(Ramu-)從被窩(Beva-)起來看到晴天(Suni-)爽啦(Sora-)<br>• Bcr-Abl：Be careful(Bcr) 姨媽(Ima-)大殺(Dasa-)你囉(Nilo-)", mn: true }
      ]
    },
    {
      id: "ho-tg-2", sub: "targeted",
      title: "Immune Checkpoint ＆ 黑色素瘤（MEK / BRAF）",
      sci: "Nivolumab / Pembrolizumab / Atezolizumab / Ipilimumab / Catumaxomab / MEK & BRAF",
      prompt: "Anti-PD1 vs Anti-PDL1 vs Anti-CTLA-4、雙特異抗體 EpCAM/CD3、-metinib / -rafenib",
      fields: [
        { l: "Immune Checkpoint Inhibitors", v: "• <strong>Anti-PD1（作用於 T cell）</strong>：<span class='hi'>Nivolumab、Pembrolizumab</span><br>• <span class='hi'>Anti-PDL1（作用於 tumor cell/APC，108-2）</span>：<strong>Atezolizumab、Avelumab、Durvalumab</strong><br>• <strong>Anti-CTLA-4（作用於活化 T cell）</strong>：<span class='hi'>Ipilimumab</span>" },
        { l: "雙特異抗體 ＆ 轉移性黑色素瘤（MEK + BRAF）", v: "• <strong>Catumaxomab</strong>：同時接大量表現 <span class='hi'>EpCAM</span> 之腫瘤 ＆ T cell 之 <span class='hi'>CD3</span> 活化 T cell<br>• <strong>Anti-MEK1/2 (-metinib)</strong>：Trametinib、Cobimetinib、Binimetinib（可逆抑 MEK1/2）<br>• <strong>BRAF inhibitor (-rafenib)</strong>：Vemurafenib、Dabrafenib、Encorafenib（常合併 MEKi 治轉移性黑色素瘤）" },
        { l: "口訣", v: "第一(PD-1)你(Ni-)騙 bro(Pembro-)；Later(PD-L1)又 AAD (Atezo-, Ave-, Durva-)；做壞事要依比例(Ipili-)啦(CTLA-4)", mn: true }
      ]
    }
  ]
);
