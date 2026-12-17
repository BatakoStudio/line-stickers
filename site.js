(() => {
  const storeUrl = ""; // 販売開始後に、確認済みのLINE STOREの商品URLを設定。
  if (!storeUrl) return;
  const link = document.getElementById("store");
  link.href = storeUrl;
  link.hidden = false;
})();
