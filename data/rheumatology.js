window.registerPharmaUnit(
  {
    id: "rheumatology",
    name: "風濕免疫科用藥",
    en: "Rheumatology & Gout",
    icon: "🦴",
    color: "#D97706",
    subs: [
      { id: "nsaid", name: "NSAID ＆ Acetaminophen", color: "#B45309" },
      { id: "gout", name: "痛風用藥（急性 / 慢性 / IL-1）", color: "#C2410C" }
    ]
  },
  [
    {
      id: "rh-ns-1", sub: "nsaid",
      title: "NSAID 總論・Salicylic Acid・Propionate（丙酸類）",
      sci: "Aspirin / Diflunisal / Naproxen / Oxaprozin / Ibuprofen / Ketoprofen",
      prompt: "COX1 vs COX2、氣喘禁忌、Reye syndrome、關閉 PDA、抑 COX+LOX",
      fields: [
        { l: "NSAID 總論（解熱、鎮痛、抗發炎）", v: "① 肝代謝、與 albumin 結合<br>② <strong>抑 COX1 (constitutive)</strong>：胃酸↑破腸黏膜、抑血小板、鈉滯留/腎功能↓（Sulindac、Nabumetone 無活性腎排出，影響小）<br>③ <strong>抑 COX2 (inducible)</strong>：消炎止痛、促血小板<br>④ <span class='hi'>共同副作用</span>：反促 Lipoxygenase 使 LTC4↑ → 支氣管收縮，故<span class='hi'>氣喘患者避免使用</span>" },
        { l: "Salicylic acid（Aspirin / Diflunisal）", v: "• <span class='hi'>Aspirin (108-2)</span>：抑 COX1 &gt; COX2；<span class='hi'>低劑量不可逆抗血小板</span>（抗血栓/中風/AMI，術前 5~7 天停用）、抗大腸癌。<br>副作用：消化性潰瘍、<span class='hi'>痛風不可用</span>（抑尿酸腎小管分泌）、中毒→鹼化尿液利排、<span class='hi'>流感/VZV 小孩禁用（併發雷氏症候群 Reye's syndrome）</span><br>• <strong>Diflunisal</strong>：不穿 BBB，<span class='hi'>無解熱作用</span>（得了 2 倍流感 Di-flu 難退燒）" },
        { l: "Propionate（丙酸類）", v: "• <strong>Naproxen</strong>：解熱強，治慢性（拿 Pro 扇）<br>• <strong>Oxaprozin</strong>：<span class='hi'>促尿酸排泄 → 治痛風</span><br>• <strong>Ibuprofen</strong>：解熱強、<span class='hi'>可治(關閉) PDA (109-1)</span><br>• <span class='hi'>Ketoprofen</span>：<span class='hi'>同時抑制 COX、LOX (106-1)</span>" }
      ]
    },
    {
      id: "rh-ns-2", sub: "nsaid",
      title: "Acetate・COX-2 Selective ＆ Acetaminophen",
      sci: "Indomethacin / Ketorolac / Nabumetone / Celecoxib / Acetaminophen",
      prompt: "腎毒性最大、術後強效止痛、唯一非酸性、磺胺過敏禁用、解毒劑 NAC",
      fields: [
        { l: "Acetate 類", v: "• <span class='hi'>Indomethacin</span>：① <span class='hi'>抗發炎強（治痛風佳）</span>（抑 PLA/PLC、降嗜中性球移動與 T/B 增生）② <span class='hi'>治(關閉) PDA (107-1)</span>；<span class='hi'>腎毒性最大</span><br>• <strong>Diclofenac</strong>：抗發炎強，治 RA/OA/AS，COX-2 selective，肝毒性<br>• <strong>Sulindac</strong>：治 RA、抗大腸/前列腺/乳癌；腎毒性小、有肝毒性<br>• <strong>Tolmetin</strong>：<span class='hi'>無法治痛風</span>（阿死 Asp- 痛沒停 Tolmetin → 痛風別用）<br>• <span class='hi'>Ketorolac</span> (IV/IM)：<span class='hi'>急診強效止痛、術後止痛 (106-1)</span>；嚴重腸胃副作用（踢痛揉 leg）<br>• <strong>Etodolac</strong>：COX-2 selective｜<strong>Nabumetone</strong>：<span class='hi'>酮類，唯一非酸性</span>" },
        { l: "Fenamates / Oxicam / COX-2 Selective", v: "• <strong>Fenamates</strong>：Mefenamic acid（緩解經痛，懷孕兒童不可用）、Meclofenamate<br>• <strong>Oxicam</strong>：Piroxicam（腸胃副作用）、Meloxicam（低劑量 COX-2 selective）<br>• <span class='hi'>COX-2 selective</span>（Diclofenac, Etodolac, Meloxicam, <span class='hi'>Celecoxib</span>, Rofecoxib 已下架）：腸胃副作用小，但<span class='hi'>增加 MI、中風風險</span>。<span class='hi'>Celecoxib</span> 高度選擇、治 RA/OA、<span class='hi'>無抗血小板作用、磺胺類過敏不可用</span>" },
        { l: "非 NSAID 解熱鎮痛 — Acetaminophen", v: "① <span class='hi'>適用：兒童感染病毒 (109-1)</span>（避 Aspirin 之 Reye's syndrome）、腸胃症狀或出血患者<br>② 對 COX 影響小、作用於 CNS；<span class='hi'>抗發炎、抗血小板作用弱</span>；不刺激腸胃<br>③ 靠 phase II 代謝；<span class='hi'>長期大量具肝毒性</span> → 解毒劑：<span class='hi'>N-Acetylcysteine (補充 GSH，10 小時內)</span>", tx: true }
      ]
    },
    {
      id: "rh-gt-1", sub: "gout",
      title: "痛風用藥：急性止痛 ＆ 慢性降尿酸 ＆ IL-1 抑制劑",
      sci: "Colchicine / Allopurinol / Febuxostat / Probenecid / Rasburicase / Anakinra",
      prompt: "秋水仙素機轉與停藥指標、XO 抑制與 6-MP 交互作用、Uricase 溶血",
      fields: [
        { l: "急性止痛", v: "• <span class='hi'>Colchicine (秋水仙素)</span>：① <span class='hi'>抑制 Neutrophils 上 tubulin 聚合成 microtubule</span> → 白血球趨化性/吞噬↓ ② 抑紡錘絲→抗癌藥。副作用：噁心嘔吐腹瀉腹痛（<span class='hi'>中毒症狀出現即停藥</span>）、長期致 agranulocytosis；孕婦及心肝腎病不宜<br>• <strong>NSAID</strong>：Indomethacin、Ketorolac；<span class='hi'>勿用 Aspirin</span>（與尿酸競爭排出）" },
        { l: "慢性降尿酸 — 抑制合成（XO inhibitor）", v: "<span class='hi'>Allopurinol、Febuxostat</span>：<span class='hi'>抑制 Xanthine oxidase (XO) (107-2)</span> → 減少尿酸合成。<br>副作用：<span class='hi'>SJS、TEN</span>；與 <span class='hi'>Azathioprine、6-MP 併用時此二藥應減量為 1/4</span>。<br>（口訣：全純肉 Allo- 造就肥不瘦 Febuxo-，少吃點 XO 醬）" },
        { l: "慢性降尿酸 — 促排泄 ＆ Uricase", v: "• <strong>促排泄（抑腎小管再吸收）</strong>：<span class='hi'>Probenecid、Sulfinpyrazone、Benzbromarone、Lesinurad、Oxaprozin</span>。應<span class='hi'>併服大量水或鹼化尿液</span>；副作用：過敏、尿酸結石；競爭抑腎小管分泌 Penicillin/Sulfonamides<br>• <span class='hi'>Pegloticase、Rasburicase</span> (IV)：uricase-like，將尿酸代謝為水溶性 <span class='hi'>allantoin</span>；副作用：誘發急性痛風、<span class='hi'>G6PD 缺乏溶血</span>" },
        { l: "IL-1 inhibitors", v: "• <strong>Anakinra</strong>：抑 IL-1α ＆ IL-1β（原用於 RA）<br>• <strong>Canakinumab</strong>：anti-IL-1β 抗體<br>• <strong>Rilonacept</strong>：似 IL-1 受體結合位，阻止 IL-1 與受體結合" }
      ]
    }
  ]
);
