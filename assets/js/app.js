document.querySelector("[data-menu-toggle]")?.addEventListener("click", event => {
  const menu = document.querySelector("[data-menu]");
  const open = menu.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelector("[data-mock-login]")?.addEventListener("submit", event => {
  event.preventDefault();
  if (event.currentTarget.reportValidity()) location.href = "owner/dashboard.php";
});
document.querySelector("[data-customer-form]")?.addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const customer = Object.fromEntries(new FormData(event.currentTarget));
  sessionStorage.setItem("yummy-customer", JSON.stringify(customer));
  location.href = "checkout.php";
});
