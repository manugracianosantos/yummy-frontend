(function () {
  async function apiRequest(url, options = {}) {
    const headers = { Accept: "application/json", ...(options.headers || {}) };
    if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
    const response = await fetch(url, { ...options, headers });
    let payload;
    try { payload = await response.json(); } catch { throw new Error("O servidor retornou uma resposta inválida."); }
    if (!response.ok || payload.success !== true) throw new Error(payload.message || "Não foi possível concluir a solicitação.");
    return payload;
  }
  function showAlert(element, message, type = "info") {
    if (!element) return;
    element.textContent = message; element.className = `alert ${type}`; element.hidden = false;
    element.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  window.Yummy = { apiRequest, showAlert, money: value => Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) };
})();
