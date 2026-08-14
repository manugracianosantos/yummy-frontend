(() => {
  const { money } = window.Yummy;
  const target = document.querySelector("[data-last-order]");
  const statusKey = "yummy-order-statuses";
  const labels = {
    recebido: { title:"Pedido recebido", text:"Seu pedido chegou ao estabelecimento e aguarda aceite." },
    aceito: { title:"Pedido aceito", text:"O estabelecimento aceitou seu pedido." },
    em_preparo: { title:"Em preparo", text:"Seu pedido está sendo preparado." },
    pronto: { title:"Pronto para retirada", text:"Seu pedido está pronto para retirada na loja." },
    retirado: { title:"Pedido retirado", text:"Pedido concluído. Obrigado por comprar com a Yummy!" }
  };

  function render() {
    const order = JSON.parse(localStorage.getItem("yummy-last-order") || "null");
    if (!order) return;
    const statusMap = JSON.parse(localStorage.getItem(statusKey) || "{}");
    const status = statusMap[order.id] || order.status || "recebido";
    const copy = labels[status] || { title:"Acompanhando pedido", text:"O status do seu pedido foi atualizado." };
    target.innerHTML = `<p class="eyebrow">Pedido #${order.id}</p><h2>${copy.title}</h2><p>${copy.text}</p><div class="status-step"><span class="badge ${status}">${status.replace("_", " ")}</span><p><b>Total:</b> ${money(order.total)}</p><p class="muted">Retirada na loja</p></div><a class="btn btn-primary" href="cardapio.php">Voltar ao cardápio</a>`;
  }

  render();
  // Demonstração em uma mesma origem/navegador. No backend, o cliente consultará o status persistido do pedido.
  window.addEventListener("storage", event => { if (event.key === statusKey) render(); });
})();
