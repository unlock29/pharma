// Central Pharmacology Unit Registry
// 新增其他單元時，只要在 data/ 新增一個 js 檔，並在這裡與 index.html 註冊即可
window.PHARMA_UNITS = [];
window.PHARMA_CARDS = [];

window.registerPharmaUnit = function (unitMeta, cards) {
  window.PHARMA_UNITS.push(unitMeta);
  cards.forEach((c) => {
    c.unitId = unitMeta.id;
    window.PHARMA_CARDS.push(c);
  });
};
