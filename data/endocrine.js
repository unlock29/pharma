window.registerPharmaUnit(
  {
    id: "endocrine",
    name: "內分泌・新陳代謝科",
    en: "Endocrinology & Metabolism",
    icon: "🧬",
    color: "#7C3AED",
    subs: [
      { id: "pituitary", name: "1. 腦下垂體（GH、PRL、ADH）", color: "#6D28D9" },
      { id: "thyroid", name: "2. 甲狀腺軸", color: "#2563EB" },
      { id: "adrenal", name: "3. 腎上腺軸", color: "#D97706" },
      { id: "gonad", name: "4. 性腺軸", color: "#DB2777" },
      { id: "obstetrics", name: "5. 產科與子宮收縮用藥", color: "#E11D48" },
      { id: "diabetes", name: "6. 胰臟與血糖藥物", color: "#DC2626" },
      { id: "calcium", name: "7. 副甲狀腺、血鈣與骨鬆", color: "#0D9488" }
    ]
  },
  [
    {
      id: "end-1", sub: "pituitary",
      title: "1. 腦下垂體（GH、PRL、ADH）",
      sci: "Soma- / -reotide / -mant / -pressin / -vaptan",
      prompt: "抓五組字根全包：促生長 vs. 抑生長、降泌乳激素、縮血管抗利尿 vs. 排純水",
      fields: [
        {
          l: "🧠 字根對照記憶（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">這區抓五組字根就能全包：補充生長激素看 <span class="hi">Soma-</span>（<strong>Somatropin</strong>，無效再補 IGF-1 類的 <span class="hi">Mecasermin</span>），抑制則記體抑素類似物 <span class="hi">-reotide</span>（<strong>Octreotide、Lanreotide</strong>）與字尾帶「ant」的受體拮抗劑 <span class="hi">Pegvisomant</span>，而降泌乳激素靠多巴胺致效劑 <span class="hi">Bromocriptine</span>。</p>
              <p class="story-p">後葉 ADH 用「縮血管抗利尿 vs. 排純水」對照記憶：促效劑看 <span class="hi">-pressin</span>（<strong>Terlipressin</strong> 縮血管治食道靜脈曲張出血、<strong>Desmopressin / DDAVP</strong> 抗利尿治中樞性尿崩症並促凝血），拮抗劑看 <span class="hi">-vaptan</span>（<strong>Conivaptan</strong> 非選擇性 IV、<strong>Tolvaptan</strong> 選擇性口服），專門用來排純水治低血鈉與心衰。</p>`
        }
      ]
    },
    {
      id: "end-2", sub: "thyroid",
      title: "2. 甲狀腺軸",
      sci: "Lio-/Levo- / -ate / -mazole / PTU / Iodides / I-131",
      prompt: "補原料 vs. 由上往下切斷生產線（進門 → TPO → 釋放 → 周邊轉換 → 物理摧毀）",
      fields: [
        {
          l: "🧠 字根與生產線記憶（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">甲狀腺分「補原料」與「由上往下切斷生產線」兩條線來記：補充劑看字首 <span class="hi">Lio- / Levo-</span>（短效 T₃ 是 <strong>Liothyronine</strong>、穩定首選 T₄ 是 <strong>Levothyroxine</strong>、混合是 <strong>Liotrix</strong>）。</p>
              <p class="story-p">抑制藥按合成步驟順著背：第一步用陰離子 <span class="hi">-ate</span>（<strong>Perchlorate、Pertechnetate、Thiocyanate</strong>）擋住碘進門；第二步用主力 Thioamide 字尾 <span class="hi">-mazole</span>（<strong>Methimazole、Carbimazole</strong>）與 <span class="hi">PTU</span> 擋 TPO（單記 <strong>PTU</strong> 還能擋周邊 T₄→T₃ 且孕婦首選，但傷肝）；第三步用 <span class="hi">Iodides</span>（<strong>Lugol's、KI</strong>）擋釋放兼術前減血流；最後用 <span class="hi">Propranolol</span> 與 <span class="hi">Hydrocortisone</span> 擋周邊轉換與交感症狀，或直接以 <span class="hi">¹³¹I</span> 物理摧毀（孕婦哺乳禁用）。</p>`
        }
      ]
    },
    {
      id: "end-3", sub: "adrenal",
      title: "3. 腎上腺軸",
      sci: "Fludro- / Corti-/Predni- / -methasone / Enzyme Inhibitors / -one / RU486",
      prompt: "留鈉之王 vs. 抗發炎長短效；砍酵素工廠（由上往下）vs. 堵受體",
      fields: [
        {
          l: "🧠 字根對照記憶（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">促效類固醇記「留鈉之王 vs. 抗發炎長短效」：字首帶 <span class="hi">Fludro-</span>（<strong>Fludrocortisone</strong>）留鈉最強（250 倍）；短中效看 <span class="hi">Corti- / Predni-</span>（<strong>Cortisone、Hydrocortisone、Prednisone、Prednisolone、Methylprednisolone</strong>），中效不留鈉記 <span class="hi">Triamcinolone</span>，長效抗發炎最強且完全不留鈉認字尾 <span class="hi">-methasone</span>（<strong>Dexamethasone、Betamethasone</strong>）。</p>
              <p class="story-p">抑制藥分「砍酵素工廠」與「堵受體」：砍合成依路徑由上往下記 <span class="hi">Aminoglutethimide</span>（最源頭側鏈與 Aromatase）、<span class="hi">Ketoconazole</span>（原抗黴菌，擋 17α 與 17,20）、<span class="hi">Metyrapone</span>（擋 11β 並測 ACTH 功能）及麻醉藥 <span class="hi">Etomidate</span>；堵受體則認字尾 <span class="hi">-one</span> 擋醛固酮（<strong>Spironolactone</strong> 兼抗雄激素治多毛、<strong>Eplerenone</strong>），以及同時堵皮質醇與黃體素的 <span class="hi">Mifepristone（RU486）</span>。</p>`
        }
      ]
    },
    {
      id: "end-4", sub: "gonad",
      title: "4. 性腺軸（GnRH、雌激素、黃體素、雄激素）",
      sci: "-relin/-lide / -relix / -xifene / -trozole / -gest- / -asteride / -lutamide",
      prompt: "字尾最整齊的一區：GnRH、SERM、Aromatase、黃體素世代、抗雄激素三件套",
      fields: [
        {
          l: "🧠 字根總整（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">這區字尾規則最整齊：GnRH 記 <span class="hi">-relin / -lide</span> 是類似物（<strong>Leuprolide、Goserelin、Buserelin、Histrelin、Triptorelin、Nafarelin</strong>，脈衝促排卵、持續使用反變抑制），<span class="hi">-relix</span> 則是直接拮抗（<strong>Degarelix、Abarelix、Cetrorelix</strong>）。</p>
              <p class="story-p">雌激素以 <span class="hi">Ethinyl estradiol（EE）／Mestranol</span> 補充，SERM 認 <span class="hi">-xifene / -phene</span>（<strong>Raloxifene、Bazedoxifene</strong> 保骨；<strong>Tamoxifen</strong> 抗乳癌；<strong>Clomiphene</strong> 促排卵），擋合成的 Aromatase 抑制劑認 <span class="hi">-trozole</span>（<strong>Letrozole、Anastrozole、Fadrozole</strong>）。</p>
              <p class="story-p">黃體素促效看字根 <span class="hi">-gest-</span>（二代 <strong>Levonorgestrel</strong>、三代 <strong>Desogestrel／Gestodene</strong>，四代抗雄激素記 <strong>DRSP 與 CPA</strong>），事後調節用 SPRM <span class="hi">Ulipristal</span>，拮抗為 <span class="hi">Mifepristone</span>。</p>
              <p class="story-p">抗雄激素三件套為：擋合成 <span class="hi">Abiraterone</span>、擋 5α-reductase 治攝護腺肥大與多毛認 <span class="hi">-asteride</span>（<strong>Finasteride、Dutasteride</strong>）、堵受體治攝護腺癌認 <span class="hi">-lutamide</span>（<strong>Flutamide、Bicalutamide、Nilutamide、Enzalutamide</strong>）。</p>`
        }
      ]
    },
    {
      id: "end-5", sub: "obstetrics",
      title: "5. 產科與子宮收縮用藥（墮胎、引產、安胎）",
      sci: "Mifepristone / -prost- / Oxytocin vs. Indomethacin / Atosiban / Ritodrine / MgSO4",
      prompt: "對稱記憶：拆黃體素＋催收縮 vs. 反向把所有收縮開關全關掉來安胎",
      fields: [
        {
          l: "🧠 對稱記憶（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">直接用「拆黃體素＋催收縮 vs. 反向全關掉安胎」對稱記憶：墮胎或引產止血先用 <span class="hi">Mifepristone</span> 撤掉黃體素，再派前列腺素 <span class="hi">-prost-</span> 家族上場（<strong>Misoprostol</strong> 對應 PGE₁、<strong>Dinoprostone</strong> 對應 PGE₂、<strong>Carboprost</strong> 對應 PGF₂α），或配催產素 <span class="hi">Oxytocin</span>／<strong>Carbetocin</strong> 與麥角 <span class="hi">Ergonovine</span> 促使子宮收縮。</p>
              <p class="story-p">反過來安胎就是把收縮開關全關掉：用 NSAID <span class="hi">Indomethacin</span> 關前列腺素、用字首像 anti-oxytocin 的 <span class="hi">Atosiban</span> 擋催產素，再靠 β₂ 致效劑 <span class="hi">Ritodrine</span>、鈣離子競爭者 <span class="hi">MgSO₄</span> 或 CCB <span class="hi">Nifedipine</span> 鬆弛平滑肌（自然產前放鬆骨盆底肌另記抗膽鹼藥 <span class="hi">Scopolamine／Hyoscine-N-butylbromide</span>）。</p>`
        }
      ]
    },
    {
      id: "end-6", sub: "diabetes",
      title: "6. 胰臟與血糖藥物（OAD & 胰島素）",
      sci: "Gli-/Gly- / -glinide / -glutide / -gliptin / -glitazone / -gliflozin / LAG & DGD",
      prompt: "抓住所有 Gli-/Gly- 家族字尾差異 ＋ 胰島素時效口訣 LAG / DGD",
      fields: [
        {
          l: "🧠 Gli- 家族字尾＋胰島素時效（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">降血糖藥抓住所有 <strong>Gli-/Gly-</strong> 家族的「字尾差異」就不會搞混：關 K⁺ 通道促分泌看字首 <span class="hi">Gli- / Gly-</span>（SU 類如 <strong>Glimepiride、Glipizide、Glyburide</strong>，易低血糖）與餐後短效字尾 <span class="hi">-glinide</span>（<strong>Repaglinide、Nateglinide</strong>）；腸泌素系統認 <span class="hi">-glutide</span> 為 GLP-1 針劑（<strong>Liraglutide、Semaglutide、Dulaglutide、Albiglutide</strong>，另有 <strong>Exenatide</strong> 與雙效 <strong>Tirzepatide</strong>，兼具減重與心腎保護），<span class="hi">-gliptin</span> 為防止其水解的 DPP-4 抑制劑（<strong>Sitagliptin、Linagliptin、Saxagliptin</strong>）。</p>
              <p class="story-p">增敏感記 Biguanide（<span class="hi">Metformin</span> 活化 AMPK，注意乳酸中毒）與字尾 <span class="hi">-glitazone</span>（TZD 類 <strong>Rosi-/Pio-glitazone</strong> 活化 PPARγ，易水腫惡化心衰）；擋腸道吸糖認帶醣字根的 <span class="hi">Acarbose／Miglitol</span>，腎臟排糖認帶 <strong>flo（flow）</strong> 字根的 SGLT2 抑制劑 <span class="hi">-gliflozin</span>（<strong>Empa-/Cana-/Dapa-gliflozin</strong>，讓糖隨尿流出並護心腎）。</p>
              <p class="story-p">注射胰島素記時效口訣「超短 <span class="hi">LAG</span>、長效無峰 <span class="hi">DGD</span>」：超短效 <strong>L</strong>ispro、<strong>A</strong>spart、<strong>G</strong>lulisine，短效 <strong>Regular</strong>，中效 <strong>NPH</strong>，長效 <strong>D</strong>etemir、<strong>G</strong>largine、<strong>D</strong>egludec。</p>`
        }
      ]
    },
    {
      id: "end-7", sub: "calcium",
      title: "7. 副甲狀腺、血鈣與骨質疏鬆",
      sci: "-dronate / -xifene / Denosumab / -paratide / -calc- / Cinacalcet",
      prompt: "三組字根：守（抑破骨）、攻（促造骨）、調鈣（維生素 D 與擬鈣劑）",
      fields: [
        {
          l: "🧠 守・攻・調鈣三組字根（開啟「遮紅字」可當填空刷題）",
          story: true,
          v: `<p class="story-p">這區分成「守（抑破骨）、攻（促造骨）、調鈣」三組字根記憶：防守主力認雙磷酸鹽字尾 <span class="hi">-dronate</span>（<strong>Alen-/Iban-/Zole-/Rise-dronate</strong>）、SERM 字尾 <span class="hi">-xifene</span>（<strong>Raloxifene、Bazedoxifene</strong>）、擋 RANKL 的單株抗體 <span class="hi">Denosumab</span>（-mab）及降鈣素 <span class="hi">Calcitonin</span>，外加攻守兼具的 <strong>Strontium ranelate</strong>。</p>
              <p class="story-p">進攻造骨認帶有副甲狀腺字根的 <span class="hi">-paratide</span>（<strong>Teriparatide、Abaloparatide</strong>，低劑量間歇給予促造骨）。</p>
              <p class="story-p">保健與調鈣統一認 <span class="hi">-calc-</span>：維生素 D 家族（D₂ <strong>Ergocalciferol</strong>、D₃ <strong>Cholecalciferol</strong>、活性最強 <strong>Calcitriol</strong>），以及名字像「模擬鈣」的 <span class="hi">Cinacalcet</span> 專門壓制副甲狀腺亢進（副甲狀腺低下則補 <strong>Natpara</strong>）。</p>`
        }
      ]
    }
  ]
);
