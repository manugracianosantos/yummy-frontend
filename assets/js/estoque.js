(() => {
  const { apiRequest, showAlert, money } = window.Yummy;
  const endpoint = "../api/produtos.php";
  const grid = document.querySelector("[data-inventory]");
  const loading = document.querySelector("[data-products-loading]");
  const empty = document.querySelector("[data-products-empty]");
  const alert = document.querySelector("[data-alert]");
  const modal = document.querySelector("#produto-modal");
  const confirmModal = document.querySelector("#confirmacao-modal");
  const form = document.querySelector("[data-product-form]");
  let products = [], deletingId = null;

  const escapeHtml = value => String(value ?? "").replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[char]);
  function render() {
    loading.hidden = true; empty.hidden = products.length > 0; grid.hidden = products.length === 0;
    grid.innerHTML = products.map(product => `<article class="inventory-item"><div class="inventory-image">${product.imagem ? `<img src="../assets/products/${encodeURIComponent(product.imagem)}" alt="${escapeHtml(product.nome)}">` : `<span class="muted">Sem imagem</span>`}</div><div class="inventory-body"><div class="inventory-title-row"><div><span class="inventory-category">${escapeHtml(product.categoria)}</span><h2>${escapeHtml(product.nome)}</h2></div><span class="stock-chip ${product.estoque <= 5 ? "stock-low" : "stock-ok"}">${product.estoque} un.</span></div><p class="inventory-description">${escapeHtml(product.descricao || "Sem descrição cadastrada.")}</p><div class="inventory-footer"><b class="inventory-price">${money(product.preco)}</b><div class="inline-actions"><button class="btn btn-secondary btn-small" data-edit="${product.id}">Editar</button><button class="btn btn-ghost-danger btn-small" data-delete="${product.id}">Excluir</button></div></div></div></article>`).join("");
  }
  async function load() {
    try { const result = await apiRequest(endpoint); products = result.data || []; render(); }
    catch (error) { loading.hidden = true; showAlert(alert, error.message, "error"); empty.hidden = false; }
  }
  function openForm(product = null) {
    form.reset(); form.querySelectorAll(".field-error").forEach(el => el.textContent = "");
    document.querySelector("#produto-modal-title").textContent = product ? "Editar produto" : "Adicionar produto";
    form.querySelector("[data-button-label]").textContent = product ? "Salvar alterações" : "Adicionar produto";
    if (product) Object.entries(product).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value ?? ""; });
    modal.showModal();
  }
  document.querySelector("[data-add-product]").addEventListener("click", () => openForm());
  grid.addEventListener("click", event => {
    const edit = event.target.closest("[data-edit]"); const remove = event.target.closest("[data-delete]");
    if (edit) openForm(products.find(item => item.id === Number(edit.dataset.edit)));
    if (remove) { deletingId = Number(remove.dataset.delete); confirmModal.showModal(); }
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (event.submitter?.value === "cancel") { modal.close(); return; }
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form)); const id = Number(data.id) || null;
    const payload = { nome:data.nome.trim(), categoria:data.categoria.trim(), preco:Number(data.preco), estoque:Number(data.estoque), descricao:data.descricao.trim(), imagem:data.imagem.trim() || null, ativo:true };
    const button = form.querySelector("[data-submit-product]"); button.disabled = true; button.querySelector(".spinner").hidden = false;
    try {
      // BACKEND: o mesmo fluxo passará a persistir via POST/PATCH sem mudanças na interface.
      const result = await apiRequest(id ? `${endpoint}?id=${id}` : endpoint, { method:id ? "PATCH" : "POST", body:JSON.stringify(payload) });
      if (id) products = products.map(item => item.id === id ? { ...item, ...result.data, id } : item); else products.unshift(result.data);
      render(); modal.close(); showAlert(alert, result.message, "success");
    } catch (error) { showAlert(alert, error.message, "error"); }
    finally { button.disabled = false; button.querySelector(".spinner").hidden = true; }
  });
  document.querySelector("[data-confirm-form]").addEventListener("submit", async event => {
    event.preventDefault(); if (event.submitter?.value === "cancel") { confirmModal.close(); return; }
    try { const result = await apiRequest(`${endpoint}?id=${deletingId}`, { method:"DELETE" }); products = products.filter(item => item.id !== deletingId); render(); confirmModal.close(); showAlert(alert, result.message, "success"); }
    catch (error) { confirmModal.close(); showAlert(alert, error.message, "error"); }
  });
  load();
})();
