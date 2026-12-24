(() => {
  const products = window.CATALOGO ?? [];
  const grid = document.querySelector("[data-product-grid]");
  const searchInput = document.querySelector("#busqueda");
  const sortSelect = document.querySelector("#orden");
  const emptyState = document.querySelector("[data-empty-state]");
  const countLabel = document.querySelector("[data-results-count]");
  const categoryButtons = [...document.querySelectorAll("[data-category]")];
  const bagDrawer = document.querySelector("[data-bag-drawer]");
  const bagBackdrop = document.querySelector(".drawer-backdrop");
  const bagItems = document.querySelector("[data-bag-items]");
  const bagEmpty = document.querySelector("[data-bag-empty]");
  const drawerFooter = document.querySelector("[data-drawer-footer]");
  const toast = document.querySelector("[data-toast]");
  const storageKey = "la-merello-lista-consultas";
  const whatsappPhone = "5491144753796";
  let activeCategory = "Todos";
  let toastTimer;
  let bag = readBag();

  document.querySelector("[data-year]").textContent = new Date().getFullYear();
  document.querySelector("[data-total-count]").textContent = products.length;

  function readBag() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((item) =>
        item &&
        typeof item.id === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        products.some((product) => product.id === item.id)
      );
    } catch (error) {
      console.warn("No se pudo recuperar la lista guardada.", error);
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(bag));
    } catch (error) {
      console.warn("No se pudo guardar la lista de consultas.", error);
    }
  }

  function renderProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase("es");
    const visibleProducts = products
      .filter((product) => activeCategory === "Todos" || product.category === activeCategory)
      .filter((product) => `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase("es").includes(query));

    if (sortSelect.value === "nombre") {
      visibleProducts.sort((a, b) => a.name.localeCompare(b.name, "es"));
    }

    grid.innerHTML = visibleProducts.map((product) => `
      <article class="product-card">
        <button class="product-image-button" type="button" data-add-product="${product.id}" aria-label="Agregar ${escapeHtml(product.name)} a mi lista">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
          <span class="image-category">${escapeHtml(product.category)}</span>
          <span class="quick-add" aria-hidden="true">+</span>
        </button>
        <div class="product-info">
          <div class="product-title-row">
            <h3>${escapeHtml(product.name)}</h3>
            <span class="product-id">${escapeHtml(product.id)}</span>
          </div>
          <p>${escapeHtml(product.description)}</p>
          <div class="product-bottom">
            <span class="price-prompt">Consultar precio</span>
            <button class="add-button" type="button" data-add-product="${product.id}">
              <span>Sumar a mi lista</span><span aria-hidden="true">+</span>
            </button>
          </div>
        </div>
      </article>
    `).join("");

    countLabel.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "objeto" : "objetos"}`;
    emptyState.hidden = visibleProducts.length > 0;
    grid.hidden = visibleProducts.length === 0;
  }

  function renderBag() {
    const itemCount = bag.reduce((total, item) => total + item.quantity, 0);
    document.querySelector("[data-bag-count]").textContent = itemCount;
    bagEmpty.hidden = bag.length > 0;
    drawerFooter.hidden = bag.length === 0;
    bagItems.innerHTML = bag.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      if (!product) return "";
      return `
        <article class="bag-item">
          <img src="${escapeHtml(product.image)}" alt="" />
          <div class="bag-item-info">
            <h3>${escapeHtml(product.name)}</h3>
            <span>${escapeHtml(product.id)} · Consultar precio</span>
            <div class="quantity-control" aria-label="Cantidad">
              <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Quitar una unidad">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Agregar una unidad">+</button>
            </div>
          </div>
          <button class="remove-button" type="button" data-remove-product="${product.id}" aria-label="Quitar ${escapeHtml(product.name)} de la lista">×</button>
        </article>
      `;
    }).join("");

    const message = [
      "Hola La Merello, quiero consultar por estos objetos:",
      ...bag.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        return product ? `• ${product.name} (x${item.quantity})` : "";
      }).filter(Boolean),
      "",
      "¿Me cuentan precio, medidas, estado y disponibilidad?"
    ].join("\n");
    document.querySelector("[data-whatsapp-order]").href = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
  }

  function addToBag(id) {
    const product = products.find((entry) => entry.id === id);
    if (!product) return;
    const existing = bag.find((item) => item.id === id);
    if (existing) {
      existing.quantity += 1;
    } else {
      bag.push({ id, quantity: 1 });
    }
    saveBag();
    renderBag();
    showToast(`${product.name} se sumó a tu lista`);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function openBag() {
    bagDrawer.setAttribute("aria-hidden", "false");
    bagDrawer.removeAttribute("inert");
    bagDrawer.classList.add("is-open");
    bagBackdrop.hidden = false;
    document.body.classList.add("drawer-open");
    bagDrawer.querySelector("[data-close-bag]").focus();
  }

  function closeBag() {
    bagDrawer.setAttribute("aria-hidden", "true");
    bagDrawer.setAttribute("inert", "");
    bagDrawer.classList.remove("is-open");
    bagBackdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    document.querySelector("[data-open-bag]").focus();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      categoryButtons.forEach((filter) => filter.classList.toggle("is-active", filter === button));
      renderProducts();
    });
  });

  searchInput.addEventListener("input", renderProducts);
  sortSelect.addEventListener("change", renderProducts);
  document.querySelector("[data-clear-search]").addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "Todos";
    categoryButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.category === "Todos"));
    renderProducts();
  });

  grid.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-product]");
    if (addButton) addToBag(addButton.dataset.addProduct);
  });

  bagItems.addEventListener("click", (event) => {
    const quantityButton = event.target.closest("[data-quantity]");
    const removeButton = event.target.closest("[data-remove-product]");

    if (quantityButton) {
      const item = bag.find((entry) => entry.id === quantityButton.dataset.quantity);
      if (!item) return;
      item.quantity += Number(quantityButton.dataset.change);
      bag = bag.filter((entry) => entry.quantity > 0);
      saveBag();
      renderBag();
    }

    if (removeButton) {
      bag = bag.filter((item) => item.id !== removeButton.dataset.removeProduct);
      saveBag();
      renderBag();
    }
  });

  document.querySelector("[data-open-bag]").addEventListener("click", openBag);
  document.querySelectorAll("[data-close-bag]").forEach((button) => button.addEventListener("click", closeBag));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && bagDrawer.classList.contains("is-open")) closeBag();
  });

  renderProducts();
  renderBag();
})();
