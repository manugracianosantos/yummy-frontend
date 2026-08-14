<dialog class="modal" id="produto-modal" aria-labelledby="produto-modal-title">
  <form method="dialog" class="modal-card" data-product-form novalidate>
    <div class="modal-header"><div><p class="eyebrow">Estoque</p><h2 id="produto-modal-title">Adicionar produto</h2></div><button class="icon-btn" value="cancel" aria-label="Fechar">×</button></div>
    <input type="hidden" name="id">
    <div class="form-row">
      <div class="field"><label for="produto-nome">Nome</label><input id="produto-nome" name="nome" required maxlength="80"><small class="field-error"></small></div>
      <div class="field"><label for="produto-categoria">Categoria</label><input id="produto-categoria" name="categoria" required maxlength="50"><small class="field-error"></small></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="produto-preco">Preço (R$)</label><input id="produto-preco" name="preco" type="number" min="0.01" step="0.01" required><small class="field-error"></small></div>
      <div class="field"><label for="produto-estoque">Estoque</label><input id="produto-estoque" name="estoque" type="number" min="0" step="1" required><small class="field-error"></small></div>
    </div>
    <div class="field"><label for="produto-descricao">Descrição</label><textarea id="produto-descricao" name="descricao" rows="3" maxlength="300"></textarea></div>
    <div class="field"><label for="produto-imagem">Imagem (arquivo já disponível)</label><input id="produto-imagem" name="imagem" placeholder="Ex.: coxinha.png"><small>Upload real será implementado pelo backend.</small></div>
    <div class="modal-actions"><button class="btn btn-secondary" value="cancel">Cancelar</button><button class="btn btn-primary" type="submit" data-submit-product><span data-button-label>Adicionar produto</span><span class="spinner" hidden></span></button></div>
  </form>
</dialog>
