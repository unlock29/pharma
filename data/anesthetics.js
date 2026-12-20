window.registerPharmaUnit(
  {
    id: "anesthetics",
    name: "麻醉科用藥",
    en: "Anesthetics (Inhaled / IV / Local)",
    icon: "💉",
    color: "#4F46E5",
    subs: [
      { id: "inhaled", name: "全身麻醉：吸入性麻醉劑", color: "#6366F1" },
      { id: "iv", name: "全身麻醉：靜脈注射性麻醉劑", color: "#4F46E5" },
      { id: "local", name: "局部麻醉劑（酯類 / 醯胺類）", color: "#4338CA" }
    ]
  },
  [
    {
      id: "ane-inh-1", sub: "inhaled",
      title: "吸入性麻醉劑（N2O / Halothane / Sevo- / Des- / Iso- / En- / Methoxyflurane）",
      sci: "Inhaled Anesthetics (Maintain) & MAC / Blood-Gas Partition Coefficient",
      prompt: "MAC 與 B/G 意義、吸收排泄排序、惡性高溫、Compound A、冠狀動脈竊血",
      fields: [
        { l: "核心公式與排序（必考！）", v: "• <strong>吸收/排泄速度</strong>：<span class='hi'>Des &gt; Sevo &gt; Iso &gt; En &gt; Halo</span>（口訣：NDSIEHM 用 NDS 上 IE 逛 H&amp;M）<br>• <span class='hi'>MAC 越小、脂溶性越大、potency 越強 (106-2)(109-2)</span>（N2O &gt;100、Des 6.0、Sevo 2.0、En 1.7、Iso 1.4、Halo 0.75）<br>• <span class='hi'>Blood/Gas (B/G) 越小 → 溶解度小 → 誘導快、恢復快 (106-1)</span>（Des 0.42、N2O 0.47、Sevo 0.69、Iso 1.4、En 1.8、Halo 2.3）<br>• 濃度↑/通氣量↑ → 誘導越快；心輸出率↓ → 溶解度大者誘導速率↑；大劑量均有支氣管擴張＆子宮舒張；小劑量以 Halothane 較佳" },
        { l: "N2O ＆ Halothane", v: "• <span class='hi'>Nitrous oxide (N₂O)</span>：氣體、安全止痛佳、常併 Halothane、Second gas effect；<span class='hi'>肌肉鬆弛差</span>（需併肌鬆劑、易缺氧）、<span class='hi'>氧化 Vit. B12 致神經病變</span>、降 Methionine Synthase 致<span class='hi'>巨母紅血球性貧血</span><br>• <span class='hi'>Halothane</span>：肌鬆佳、支氣管擴張、小兒科首選（味道好、小兒不易肝毒）；止痛弱、心臟抑制、對 catecholamine 敏感↑（<span class='hi'>不可併 Epi</span>）、<span class='hi'>肝毒性/肝炎</span>、<span class='hi'>惡性高溫（Dantrolene 治 107-1）</span>" },
        { l: "Sevo- / Des- / Iso- / En- / Methoxyflurane", v: "• <strong>Sevoflurane</strong>：兒童誘導（取代 Halothane）、最不影響呼吸道、心臟影響小；與 CO₂ 吸收劑 (lime soda) 形成 <span class='hi'>compound A（腎毒性）</span><br>• <strong>Desflurane</strong>：超短效、門診手術；<span class='hi'>呼吸道刺激性</span><br>• <strong>Isoflurane</strong>：<span class='hi'>Coronary steal</span>（cf. Nitroprusside、Dipyridamole）<br>• <strong>Enflurane</strong>：高劑量致<span class='hi'>癲癇</span>、過度換氣、忌腎衰竭<br>• <strong>Methoxyflurane</strong>：效強臨床不用，肝代謝產 <span class='hi'>F⁻ 引腎毒</span>" },
        { l: "口訣", v: "Diss(Des-)台灣人的口頭禪七次(Sevo-)，愛說(Iso-)摁(En-)哈囉(Halo-)沒啥事(Methoxy-)", mn: true }
      ]
    },
    {
      id: "ane-iv-1", sub: "iv",
      title: "靜脈注射性麻醉劑（Induction + Maintain）",
      sci: "Thiopental / Midazolam / Propofol / Ketamine / Fentanyl / Etomidate",
      prompt: "誘導標準藥、唯一可 IM 的 BZD、唯一強心/解離型麻醉、胸壁僵硬、不抑心臟",
      fields: [
        { l: "Barbiturates ＆ BZD", v: "• <span class='hi'>Thiopental (107-2)</span>：超短效脂溶高、誘導標準藥、重新分布 (2nd peak)；血管擴張 (BP/CO↓)、<span class='hi'>紫質病禁用</span>、呼吸抑制氣喘禁用（Methohexital 多用於嬰兒）<br>• <strong>BZD（Midazolam / Diazepam / Lorazepam）</strong>：<span class='hi'>Midazolam 水溶性（生理 pH 變脂溶，唯一可 IM）</span>；Onset 較慢、併 opioid 易呼吸抑制、TCA 禁用、↑GABA、順行性失憶；拮抗劑：<span class='hi'>Flumazenil (108-1)</span>" },
        { l: "Propofol ＆ Ketamine（兩者性質大致相反！）", v: "• <span class='hi'>Propofol</span>：脂溶高、重新分布+代謝快、誘導維持佳、<span class='hi'>止吐</span>、注射痛(opioid/lidocaine 預防)；↑GABA、<span class='hi'>BP↓降顱內壓 (ICH 病人用)</span>、呼吸抑制氣喘禁、脂肪囤積、<span class='hi'>尿和頭髮變綠</span><br>• <span class='hi'>Ketamine</span>：<span class='hi'>解離型麻醉</span>、小孩表淺手術、大出血手術；<span class='hi'>抑制 NMDA-R (108-1)</span>、<span class='hi'>交感活性 BP↑/HR↑/IOP↑/ICP↑（唯一強心）</span>、<span class='hi'>可用於氣喘或低血壓</span>；副作用：惡夢/類神經異常 (似 PCP)" },
        { l: "Opioids (Fentanyl) ＆ Etomidate", v: "• <strong>Fentanyl</strong>：強快短、止痛佳；低血壓、呼吸抑制、<span class='hi'>胸壁僵硬 (wood chest / chest wall rigidity)</span><br>• <span class='hi'>Etomidate</span>（Imidazole 衍生物）：<span class='hi'>不抑心臟及呼吸</span>，只用於心臟疾病患者；副作用：<span class='hi'>嘔吐（Eto 會吐）、肌痙攣、注射痛</span>、抑 Epi" },
        { l: "臨床用法 ＆ 麻醉前給藥", v: "• <strong>臨床</strong>：ICU (Propofol/BZD)｜當日小手術 (Propofol)｜無痛胃腸鏡 (BZD/Opioid)<br>• <strong>麻醉前給藥</strong>：減焦慮 (BZD)、減痛 (Opioid)、減分泌 (Atropine)、鎮靜止吐 (Droperidol 抗 D2)、肌鬆/抗組織胺", tx: true }
      ]
    },
    {
      id: "ane-loc-1", sub: "local",
      title: "局部麻醉劑（酯類 Ester vs 醯胺類 Amide）",
      sci: "Tetracaine / Cocaine / Procaine / Bupivacaine / Lidocaine / Prilocaine / Ropivacaine",
      prompt: "Na+ h-Gate 機轉、神經敏感度順序、1 個 i vs 2 個 i、PABA 拮抗、棕色血與心臟毒性",
      fields: [
        { l: "機轉與影響因素（皆有中樞/神經毒性）", v: "• <strong>機轉</strong>：<span class='hi'>作用在 Na⁺ channel 內側面接受器 (h-Gate of inactivated site)</span> 阻斷之 → 無法去極化<br>• ① <span class='hi'>效長 → 作用強 → 脂溶高 (水溶低)</span><br>• ② <strong>神經纖維敏感度</strong>（有髓鞘、細者敏感）：<span class='hi'>C ≥ B &gt; A（痛 &gt; 溫 &gt; 觸 &gt; 壓 &gt; 運動）</span><br>• ③ <span class='hi'>多為弱鹼性，鹼性環境作用較好</span>（傷口酸性 → 清洗或加 NaHCO₃）；④ 常併血管收縮劑 (Epi)" },
        { l: "酯類 Ester（1 個 i，易過敏，血漿 pseudocholinesterase 代謝成 PABA）", v: "• <strong>Tetracaine (長)</strong>：脊髓麻醉｜<strong>Benzocaine (長)</strong>：表面麻劑<br>• <strong>Cocaine (中)</strong>：表面麻醉；興奮交感 → <span class='hi'>血管收縮，不須併用 Epi</span><br>• <span class='hi'>Procaine (短)</span>：IV；含 <span class='hi'>PABA 結構 → ↓磺胺藥作用（藥理拮抗）</span>" },
        { l: "醯胺類 Amide（2 個 i，不易過敏，肝 dealkylation 代謝）", v: "• <span class='hi'>Bupivacaine (長)</span>：對運動神經影響小，常用於 epidural pain；<span class='hi'>心臟毒性</span>（左旋 levo- 毒性較小）<br>• <span class='hi'>Lidocaine (中)</span>：毒性小作用廣常用、抗心律不整；副作用：耳鳴→痙攣→意識消失→心血管抑制<br>• <strong>Prilocaine (中)</strong>：EMLA cream (+Lidocaine)；<span class='hi'>代謝物使 Hb 氧化 → 棕色血（變性血紅素）</span><br>• <strong>Ropivacaine (長)</strong>：Bupivacaine 鏡像異構物，低心肌毒性、分娩減痛｜<strong>Etidocaine</strong>" },
        { l: "口訣", v: "• 酯類：四台(Tetra-)賓士(Benzo-)半夜飆車，成了治安破口(Pro-, Co-)<br>• 醯胺類：不批發(Bupiva-)叫貨久(效長)的肉批發(Ropiva-)，改做利多(Lido-)的棕色皮肉(Prilo-)", mn: true }
      ]
    }
  ]
);
