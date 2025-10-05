    const cartCount = document.getElementById("cart-count");
      const addToCartButtons = document.querySelectorAll(".add-to-cart");
      const toast = document.getElementById("toast");
      const categoryFilter = document.getElementById("categoryFilter");
      const priceFilter = document.getElementById("priceFilter");
      const sortSelect = document.getElementById("sortSelect");
      const products = document.querySelectorAll(".product");
      let cart = [];

   
      addToCartButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.name;
          const price = parseFloat(btn.dataset.price);
          cart.push({ name, price });
          cartCount.textContent = cart.length;
          showToast(`${name} added to cart`);
        });
      });

      function showToast(message) {
        toast.textContent = message;
        toast.style.display = "block";
        setTimeout(() => {
          toast.style.display = "none";
        }, 1500);
      }

     
      function filterProducts() {
        const categoryValue = categoryFilter.value;
        const priceValue = priceFilter.value;

        products.forEach((product) => {
          const price = parseFloat(product.dataset.price);
          const category = product.dataset.category;
          let visible = true;

          if (categoryValue !== "all" && category !== categoryValue) {
            visible = false;
          }

          if (priceValue === "under20" && price >= 20) visible = false;
          if (priceValue === "20to100" && (price < 20 || price > 100)) visible = false;
          if (priceValue === "over100" && price <= 100) visible = false;

          product.style.display = visible ? "block" : "none";
        });
      }

      categoryFilter.addEventListener("change", filterProducts);
      priceFilter.addEventListener("change", filterProducts);

   
      sortSelect.addEventListener("change", () => {
        const value = sortSelect.value;
        const productContainer = document.querySelector(".mac-book-pro-mac-book-pro");
        const sortedProducts = Array.from(products);

        if (value === "lowToHigh") {
          sortedProducts.sort((a, b) => a.dataset.price - b.dataset.price);
        } else if (value === "highToLow") {
          sortedProducts.sort((a, b) => b.dataset.price - a.dataset.price);
        }

        sortedProducts.forEach((p) => productContainer.appendChild(p));
      });