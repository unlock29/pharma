window.registerPharmaUnit(
  {
    id: "ans",
    name: "自律神經用藥",
    en: "Autonomic Nervous System",
    icon: "⚡",
    color: "#D97706",
    subs: [
      { id: "receptors", name: "受器與訊息路徑", color: "#D97706" },
      { id: "sympathomimetics", name: "擬交感神經藥物", color: "#EA580C" },
      { id: "sympatholytics", name: "交感神經阻斷劑", color: "#DC2626" },
      { id: "cholinomimetics", name: "膽鹼致效與青光眼", color: "#0D9488" },
      { id: "anticholinergics", name: "膽鹼拮抗與肌鬆劑", color: "#7C3AED" }
    ]
  },
  [
    // ==================== 受器與訊息路徑 ====================
    {
      id: "ans-rec-1", sub: "receptors",
      title: "交感神經受器（α1・α2・β1・β2・β3・D1/D2）",
      sci: "Adrenergic & Dopaminergic Receptors",
      prompt: "各交感受器對應 G 蛋白、主要分佈器官與生理效應（主導血壓）",
      fields: [
        { l: "α1 (Gq) ＆ α2 (Gi)", v: "• <strong>α1 (Gq)</strong>：<span class='hi'>血管平滑肌收縮</span>、<span class='hi'>瞳孔輻射肌散瞳</span>、豎毛肌收縮、<span class='hi'>前列腺／膀胱括約肌收縮</span>（故 α1-blocker 治 BPH）、<span class='hi'>男性射精</span><br>• <strong>α2 (Gi)</strong>：<span class='hi'>CNS 負回饋降交感活性</span>、<span class='hi'>血小板凝集</span>、<span class='hi'>突觸前抑制 NE / ACh 釋放</span>、抑制脂肪分解、抑制胰臟 β cell 分泌胰島素" },
        { l: "β1 (Gs) ・ β2 (Gs) ・ β3 (Gs)", v: "• <strong>β1 (Gs)</strong>：<span class='hi'>心臟收縮力↑、心跳↑</span>、腎臟 <span class='hi'>JG cell 促進 Renin 分泌</span><br>• <strong>β2 (Gs)</strong>：<span class='hi'>支氣管、血管、腸胃、子宮、冠狀動脈平滑肌舒張</span>；骨骼肌促 K⁺ 回收舒張；<span class='hi'>肝醣分解升血糖</span><br>• <strong>β3 (Gs)</strong>：<span class='hi'>脂肪分解</span>、<span class='hi'>膀胱逼尿肌舒張</span>（膀胱壁舒張）" },
        { l: "D1 (Gs) / D2 (Gi) ＆ 交感主導原則", v: "• <strong>D1 (Gs)</strong>：周邊<span class='hi'>擴張腎血管</span>（增腎血流）｜<strong>D2 (Gi)</strong>：中樞調節神經傳導<br>• <strong>自律神經主導原則</strong>：<span class='hi'>交感神經主導血壓</span>；<span class='hi'>副交感神經主導心跳</span>" }
      ]
    },
    {
      id: "ans-rec-2", sub: "receptors",
      title: "副交感神經受器（M1–M5）＆ G 蛋白路徑總整理",
      sci: "Muscarinic Receptors & GPCR / Ion Channel Pathways",
      prompt: "M1–M5 功能、男性勃起 vs 射精、Gq / Gs / Gi / 離子通道受器全表",
      fields: [
        { l: "副交感 M1 – M5 受器功能", v: "• <strong>M1 (Gq)</strong>：<span class='hi'>胃酸分泌（M1 &gt; M3）</span>、CNS<br>• <strong>M2 (Gi)</strong>：<span class='hi'>心臟減慢 SA node、心房收縮力↓</span><br>• <strong>M3 (Gq)</strong>：<span class='hi'>外分泌腺體分泌↑</span>、血管內皮 <span class='hi'>↑EDRF (NO) 致血管舒張</span>、<span class='hi'>支氣管收縮</span>、GI／泌尿平滑肌收縮且括約肌鬆弛、<span class='hi'>瞳孔縮瞳／水晶體變厚</span><br>• <strong>M4 (Gi)</strong>：CNS｜<strong>M5 (Gq)</strong>：腦血管內皮 ↑EDRF｜<strong>男性勃起</strong>：<span class='hi'>副交感 M 受器</span>" },
        { l: "GPCR 訊息傳遞路徑總整理（必考！）", v: "• <span class='hi'>Gq (↑IP3 / DAG → ↑Ca²⁺)</span>：<strong>α1、M1/M3/M5、H1、5-HT2、V1a、Gastrin</strong><br>• <span class='hi'>Gs (↑cAMP)</span>：<strong>β1/β2/β3、D1/D5、H2、5-HT4、V2</strong><br>• <span class='hi'>Gi (↓cAMP)</span>：<strong>α2、D2/D3/D4、M2/M4、H3/H4、5-HT1</strong>" },
        { l: "離子通道型受器（Ion Channel）", v: "• <span class='hi'>Na⁺ / K⁺ 陽離子通道</span>：<strong>Nicotinic (Nn / Nm)、5-HT3</strong><br>• <span class='hi'>Cl⁻ 陰離子通道</span>：GABA-A、Glycine" }
      ]
    },

    // ==================== 擬交感神經藥物 ====================
    {
      id: "ans-sym-1", sub: "sympathomimetics",
      title: "直接作用擬交感（Epi・NE・DA・Iso・選擇性 α/β）",
      sci: "Epinephrine / Norepinephrine / Dopamine / Isoproterenol / Dobutamine / Mirabegron",
      prompt: "Epi vs NE vs Iso 血壓心跳曲線、Catecholamine 特性、α1/α2/β1/β2/β3/D1 選擇性藥物",
      fields: [
        { l: "四大核心直接致效劑（血壓／心跳比較）", v: "• <span class='hi'>Epinephrine (β1=β2 &gt; α)</span>：<span class='hi'>過敏性休克首選</span>、延長局麻、青光眼、心臟停止；HR↑、收縮壓↑舒張壓↓(脈壓↑)、擴支氣管、腎血流↓、血糖乳酸↑<br>• <span class='hi'>Norepinephrine (α1=α2 &gt; β1)</span>：休克升壓（但傷腎）；BP↑↑、<span class='hi'>反射性心跳↓ (reflex bradycardia)</span>；外滲皮膚變白用 <span class='hi'>Phentolamine</span> 解<br>• <span class='hi'>Dopamine (低 D1 → 中 β1 → 高 α)</span>：<span class='hi'>急性休克首選（保心保腎）</span><br>• <span class='hi'>Isoproterenol (β1 = β2)</span>：HR↑↑、BP↓（舒張壓↓↓）" },
        { l: "選擇性 α1 / α2 / β1 / β2 / β3 / D1 / D2", v: "• <strong>α1</strong>：Oxymetazoline (鼻塞)、<span class='hi'>Phenylephrine</span> (升壓/單純散瞳/鼻塞)、Midodrine (姿態低血壓)、Methoxamine (PSVT)<br>• <strong>α2</strong>：<span class='hi'>Clonidine</span> (高血壓/ADHD 鎮靜/癌痛/戒斷/腎差可用，<span class='hi'>突停→反彈性高血壓 108-1</span>)、<span class='hi'>Methyldopa</span> (孕婦高血壓，需腦部代謝)、Tizanidine (中樞肌鬆)<br>• <strong>β1</strong>：<span class='hi'>Dobutamine</span> (急性心衰，對心肌耗氧影響小)<br>• <strong>β2 (-terol)</strong>：短效 Metaproterenol、Pirbuterol、Albuterol (Salbutamol)、Terbutaline (兼安胎)、Procaterol；長效 <span class='hi'>Salmeterol (慢長)、Formoterol (快長)</span>；<span class='hi'>Ritodrine</span> (安胎)<br>• <strong>β3</strong>：<span class='hi'>Mirabegron</span> (降膀胱張力治膀胱過動、促脂解)｜<strong>D1</strong>：<span class='hi'>Fenoldopam</span> (增腎血流術後高血壓)｜<strong>D2</strong>：Bromocriptine" },
        { l: "Catecholamine vs Non-Catecholamine", v: "• <strong>Catecholamine</strong>（Epi、NE、DA、Isoproterenol、Dobutamine）：水溶性<span class='hi'>不易進 CNS</span>，易被 <span class='hi'>COMT / MAO 代謝無法口服</span><br>• <strong>Non-Catecholamine</strong>（Ephedrine、Amphetamine、Phenylephrine、Terbutaline）：脂溶性<span class='hi'>可進 CNS</span>，不易被 COMT/MAO 代謝" }
      ]
    },
    {
      id: "ans-sym-2", sub: "sympathomimetics",
      title: "間接 ＆ 直間接混合擬交感藥物",
      sci: "Amphetamine / Methylphenidate / Modafinil / Cocaine / Tyramine / Ephedrine",
      prompt: "促釋放 vs 阻回收、過動症與猝睡症用藥、Cheese reaction、Ephedrine 混合作用",
      fields: [
        { l: "間接作用：促釋放 ＆ 阻斷回收", v: "• <span class='hi'>Amphetamine</span>：促 NE/Epi/DA 釋放＋抑 MAO；治 ADHD、猝睡症 (Narcolepsy)、降食慾；誘發精神分裂用 Chlorpromazine、中毒用 <span class='hi'>Haloperidol</span><br>• <span class='hi'>Methylphenidate (109-2)</span>：阻斷回收，治 ADHD（白天用避免失眠）<br>• <span class='hi'>Modafinil</span>：阻斷 NE/DA 回收，治 <span class='hi'>猝睡症 Narcolepsy (107-1)</span><br>• <strong>Cocaine / Amitriptyline</strong>：阻斷 NE/Epi/DA 回收" },
        { l: "Tyramine 與 Cheese Reaction", v: "• <strong>Tyramine</strong>（存在起司、紅酒、發酵食物）：正常由腸道 MAO 代謝<br>• 併用 <span class='hi'>MAOI</span> 時 Tyramine 進入交感神經末梢 → 轉成 <span class='hi'>Octopamine</span> 置換出大量 NE → 引發 <span class='hi'>高血壓危象 (Hypertensive crisis)</span>" },
        { l: "直間接混合作用（Mixed-acting）", v: "• <span class='hi'>Ephedrine</span>：氣喘、鼻塞、小兒尿床、運動禁藥<br>• <strong>Pseudoephedrine</strong>：口服去鼻充血劑<br>• <strong>Phenylpropanolamine (PPA)</strong>：因出血性中風風險已下市" }
      ]
    },

    // ==================== 交感神經阻斷劑 ====================
    {
      id: "ans-blk-1", sub: "sympatholytics",
      title: "α 受體阻斷劑 ＆ 神經元拮抗劑",
      sci: "Phenoxybenzamine / Phentolamine / Prazosin / Tamsulosin / Reserpine / Metyrosine",
      prompt: "嗜鉻細胞瘤「治療 vs 診斷」用藥、α1-blocker 副作用與 BPH 首選、交感神經元拮抗",
      fields: [
        { l: "非選擇性 α1α2 阻斷劑（嗜鉻細胞瘤必考！）", v: "• <span class='hi'>Phenoxybenzamine</span>：<span class='hi'>不可逆</span>、長效；<span class='hi'>治療</span>嗜鉻細胞瘤 (Pheochromocytoma)，睡前服防姿態性低血壓<br>• <span class='hi'>Phentolamine</span>：<span class='hi'>可逆</span>、短效；<span class='hi'>診斷</span>嗜鉻細胞瘤、解 NE 外滲皮膚缺血" },
        { l: "選擇性 α1 (-osin) ＆ α2 阻斷劑", v: "• <strong>α1 (-osin)</strong>：Prazosin、Doxazosin (效期最長)、Terazosin、<span class='hi'>Tamsulosin（α1A 專一，BPH 首選）</span>、Indoramin、Urapidil (兼 α2 / 5-HT1A agonist)<br>• α1 阻斷副作用：<span class='hi'>初劑量暈厥 (First-dose syncope)</span>、姿態性低血壓、反射性心跳↑<br>• <strong>α2 阻斷</strong>：Yohimbine (壯陽，已被 Sildenafil 取代)、Mirtazapine (抗憂鬱)" },
        { l: "交感神經元拮抗劑（突觸前）", v: "• <span class='hi'>Reserpine</span>：抑制囊泡儲存使 NE/DA/5-HT 空泡排空；副作用：<span class='hi'>鎮靜、憂鬱、帕金森氏症</span><br>• <strong>Guanethidine / Bretylium</strong>：抑制 NE 釋出（水溶無 CNS 副作用）<br>• <span class='hi'>Metyrosine</span>：抑制 <span class='hi'>Tyrosine hydroxylase</span>（合成速率決定步驟），治嗜鉻細胞瘤" }
      ]
    },
    {
      id: "ans-blk-2", sub: "sympatholytics",
      title: "β 受體阻斷劑（β1・非選擇性・αβ・ISA 王牌乒乓車）",
      sci: "Esmolol / Metoprolol / Nebivolol / Propranolol / Timolol / Carvedilol / Pindolol",
      prompt: "β1 A~M 選擇性、唯一針劑極短效、Propranolol 適應症與禁忌、ISA 口訣",
      fields: [
        { l: "選擇性 β1 阻斷劑（字首 A ~ M 記憶）", v: "• <span class='hi'>Esmolol</span>：<span class='hi'>極短效（酯酶水解），唯一針劑</span><br>• <strong>Metoprolol</strong>：慢性心衰 (CHF)、心肌梗塞後 (post-MI)<br>• <strong>Acebutolol</strong>：具 ISA（<span class='hi'>不用於 MI</span>）<br>• <span class='hi'>Nebivolol</span>：治左心衰竭，<span class='hi'>促進 NO 釋放擴血管</span>、增加胰島素敏感度" },
        { l: "非選擇性 β1β2 ＆ αβ 混合阻斷劑", v: "• <span class='hi'>Propranolol</span>：口服生體可用率低（高首渡效應）、<span class='hi'>可過 BBB</span>；治高血壓、甲亢、MI、預防偏頭痛、原發性震顫；<span class='hi'>氣喘病人小心禁用 (106-2)</span><br>• <strong>Nadolol</strong> (效期更長)、<strong>Pindolol</strong>、<span class='hi'>Timolol（青光眼首選）</span><br>• <strong>αβ 混合阻斷</strong>：<span class='hi'>Labetalol</span> (高血壓／妊娠高血壓)、<span class='hi'>Carvedilol</span> (慢性心衰竭首選之一)" },
        { l: "具內在擬交感活性 ISA（Partial Agonist）", v: "• 適應症：<span class='hi'>心搏過慢之高血壓患者</span>（較不降靜止心跳、較不影響血脂）<br>• 必背四藥：<span class='hi'>Pindolol、Carteolol、Penbutolol、Acebutolol</span><br>• 口訣：<strong>「王牌 (Ace-) 乒乓 (Pin-/Pen-) 車 (Car-)」</strong>", tx: true }
      ]
    },

    // ==================== 膽鹼致效與青光眼 ====================
    {
      id: "ans-cho-1", sub: "cholinomimetics",
      title: "膽鹼性致效劑（直接・間接可逆 -stigmine・有機磷）",
      sci: "Bethanechol / Pilocarpine / Cevimeline / Physostigmine / Neostigmine / Edrophonium",
      prompt: "M 專一 vs M+N、3°胺過 BBB vs 4°胺水溶、重症肌無力診斷/治療、有機磷解毒",
      fields: [
        { l: "直接作用膽鹼致效劑（縮瞳・水晶體變厚 106-2）", v: "• <strong>天然</strong>：Muscarine、Nicotine、Lobeline、<span class='hi'>Pilocarpine</span> (M 致效，治青光眼／口乾)<br>• <strong>合成</strong>：Acetylcholine、<strong>Methacholine</strong> (<span class='hi'>診斷氣喘</span>)、<span class='hi'>Bethanechol</span> (M 專一，抗 AChE 水解，治<span class='hi'>術後腸麻痺／尿滯留</span>)、Carbachol (M+N)、<span class='hi'>Cevimeline (M3 專一，治口乾 108-1、Sjogren 症候群)</span>" },
        { l: "間接可逆 AChE 抑制劑（-stigmine；AChE 僅在 post-synaptic）", v: "• <span class='hi'>Physostigmine</span>：<span class='hi'>3° 胺脂溶性可過 BBB</span>；治青光眼、<span class='hi'>解 Atropine ＆ TCA 中樞中毒</span><br>• <strong>4° 胺水溶性（不進中樞）</strong>：<br>  — <span class='hi'>Neostigmine</span>：<span class='hi'>重症肌無力 (MG) 首選</span>、解非去極化肌鬆劑 Tubocurarine、腸麻痺<br>  — <strong>Pyridostigmine</strong> (長效 MG)、<strong>Ambenonium</strong> (口服 MG)<br>  — <span class='hi'>Edrophonium</span>：<span class='hi'>超短效，專用於診斷 MG</span>（Tensilon test）" },
        { l: "不可逆有機磷（Organophosphates）與解毒", v: "• 毒性強弱：Soman &gt; Parathion &gt; Malathion（發生 Aging 後無法再生）<br>• <span class='hi'>Echothiophate</span>：<span class='hi'>唯一臨床用長效青光眼藥水</span><br>• 解毒劑：<span class='hi'>Atropine</span>（阻斷 M 受器保命）＋ <span class='hi'>PAM (Pralidoxime)</span>（在 aging 前再生 AChE）", tx: true }
      ]
    },
    {
      id: "ans-cho-2", sub: "cholinomimetics",
      title: "青光眼用藥 ABCDP 總整理 (108-2)",
      sci: "Timolol / Acetazolamide / Brimonidine / Pilocarpine / Latanoprost",
      prompt: "口訣區分「BD 減少房水分泌」vs「ACP 促進房水排出」",
      fields: [
        { l: "BD — 減少房水分泌（Secretion ↓）", v: "• <strong>B — β-blocker（首選）</strong>：<span class='hi'>Timolol</span>（非選擇性）、<span class='hi'>Betaxolol</span>（β1 選擇性，氣喘較安全）<br>• <strong>D — Diuretics（CAi，-zolamide）</strong>：<span class='hi'>Acetazolamide</span>（口服）、Dorzolamide / Brinzolamide（點眼）" },
        { l: "ACP — 促進房水排出（Outflow ↑）", v: "• <strong>A — Adrenergic agonist</strong>：Epinephrine、<span class='hi'>Brimonidine (α2 致效劑，兼減分泌)</span><br>• <strong>C — Cholinomimetics</strong>：<span class='hi'>Pilocarpine、Physostigmine、Echothiophate、Carbachol</span>（縮瞳拉開小樑網）<br>• <strong>P — PGF2α 類似物（-prost）</strong>：<span class='hi'>Latanoprost、Bimatoprost、Travoprost、Unoprostone</span>（促葡萄膜鞏膜排出；副作用虹膜色素沉著、睫毛變長）", tx: true }
      ]
    },

    // ==================== 膽鹼拮抗與肌鬆劑 ====================
    {
      id: "ans-ach-1", sub: "anticholinergics",
      title: "抗 M 受體拮抗劑 ＆ 抗 Nn 神經節阻斷劑",
      sci: "Atropine / Tropicamide / Scopolamine / Ipratropium / Oxybutynin / Trimethaphan",
      prompt: "散瞳睫狀肌麻痺效長→短、各系統專一抗 M 藥、三大禁忌、神經節阻斷劑",
      fields: [
        { l: "眼科散瞳＋睫狀肌麻痺（效期長 → 短）", v: "• <span class='hi'>Atropine (106-1，最長數天) → Homatropine → Cyclopentolate → Tropicamide (15~60 min 最短)</span><br>• Atropine 中毒解毒：<span class='hi'>Physostigmine</span><br>• 比較：<strong>單純散瞳（不麻痺睫狀肌）</strong>用 α1 致效劑 <span class='hi'>Phenylephrine</span>" },
        { l: "各系統抗 M 藥物 ＆ 三大禁忌", v: "• <strong>中樞防暈</strong>：<span class='hi'>Scopolamine</span>（暈車貼片、失憶）<br>• <strong>腸胃</strong>：Pirenzepine (M1 潰瘍)、Propantheline (M1+M3)、Dicyclomine (M3 止瀉)、Clidinium (IBS)<br>• <strong>氣管</strong>：<span class='hi'>Ipratropium (短效)、Tiotropium (長效)</span>（COPD／氣喘）<br>• <strong>泌尿</strong>：<span class='hi'>Oxybutynin (治尿失禁／膀胱過動 109-1)</span><br>• <strong>PD / EPS</strong>：Trihexyphenidyl、Benztropine、Biperiden<br>• <span class='hi'>抗 M 三大禁忌</span>：<strong>青光眼 (107-2)、攝護腺肥大 (BPH)、心臟病</strong>" },
        { l: "抗 Nn（神經節阻斷劑 Ganglionic Blockers）", v: "• <strong>Hexamethonium</strong>：阻斷神經節 Na⁺ 通道<br>• <span class='hi'>Trimethaphan</span>：IV 給藥，用於緊急<span class='hi'>惡性高血壓／主動脈剝離</span><br>• <span class='hi'>Mecamylamine</span>：唯一可過 BBB 口服，用於<span class='hi'>戒菸</span>與降壓" }
      ]
    },
    {
      id: "ans-ach-2", sub: "anticholinergics",
      title: "抗 Nm 周邊肌鬆劑 ＆ 中樞性肌鬆劑",
      sci: "Atracurium / Rocuronium / Sugammadex / Succinylcholine / Dantrolene / Baclofen",
      prompt: "非去極化 vs 去極化肌鬆、Hoffmann 代謝、Sugammadex、惡性高溫、Baclofen 與河豚毒",
      fields: [
        { l: "抗 Nm — 非去極化（競爭性；皆 IV/IM 口服無效 106-1）", v: "• 麻痺順序：<span class='hi'>眼臉小肌 → 四肢大肌 → 呼吸肌</span>（恢復順序相反）；多數可用 <span class='hi'>Neostigmine</span> 拮抗<br>• <strong>d-Tubocurarine</strong>（釋放 Histamine 降壓）<br>• <span class='hi'>Atracurium / Cisatracurium</span>：<span class='hi'>Hoffmann elimination 自發分解，適用肝腎功能差</span><br>• <strong>Pancuronium</strong>（不釋放 His，但抗 M 致心搏過速）<br>• <span class='hi'>Vecuronium / Rocuronium</span>（肝代謝，專屬解毒劑 <span class='hi'>Sugammadex</span> 包覆移除）<br>• <strong>Mivacurium</strong>（血漿 AChE 代謝，<span class='hi'>不可用 Neostigmine 解毒</span>）" },
        { l: "抗 Nm — 去極化（Succinylcholine）＆ RyR 阻斷（Dantrolene）", v: "• <span class='hi'>Succinylcholine</span>：<span class='hi'>起效最快、效期最短，急救插管首選 (106-2)</span>；AChE 代謝（<span class='hi'>不可用 Neostigmine</span>，Phase I 會更嚴重）；副作用：併 Halothane 誘發<span class='hi'>惡性高溫 (107-2)</span>、ICP↑、眼壓↑、<span class='hi'>高血鉀</span>、Flaccid paralysis｜另有 <strong>Decamethonium</strong><br>• <span class='hi'>Dantrolene</span>：阻斷骨骼肌肌漿網 <span class='hi'>RyR1 通道抑制 Ca²⁺ 釋出</span>，<span class='hi'>治療惡性高溫首選</span>", tx: true },
        { l: "中樞性肌鬆劑 ＆ 特殊神經毒素", v: "• <strong>Diazepam</strong>（GABA-A 開 Cl⁻ 通道）｜<span class='hi'>Baclofen (107-2)(109-1)(109-2)</span>（<span class='hi'>GABA-B 致效劑，關 Ca²⁺ 開 K⁺</span>）<br>• <strong>Tizanidine</strong>（α2 致效劑）｜<strong>Cyclobenzaprine</strong>（結構似 TCA）<br>• <span class='hi'>Botulinum toxin (BOTOX)</span>：<span class='hi'>不可逆抑制突觸前 ACh 釋放</span>（除皺、食道弛緩不能、斜視）<br>• <strong>Hemicholinium</strong>（抑 Choline 攝入）｜<span class='hi'>Tetrodotoxin (TTX，河豚毒)</span>：<span class='hi'>阻斷電壓閘控 Na⁺ 通道 (107-1)</span>" }
      ]
    }
  ]
);
