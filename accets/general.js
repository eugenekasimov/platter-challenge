// Since we don't have Liquid object PRODUCTS I create products objects here to avoid hardcode them in HTML.

let id = 1;

const PRODUCTS = [
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1761839258075-585182da7521?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1768745294197-00275e02c4f8?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 1",
    price: 21.0,
    stars: 4.3,
    reviews: 1256,
    label: "best seller",
    discount: 10,
  },
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1770034285769-4a5a3f410346?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1769708984129-adb918f38ad5?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 2",
    price: 27.0,
    stars: 3.5,
    reviews: 3434,
    label: "best seller",
    discount: 20,
  },
  {
    id: id++,
    images: {
      url1: "https://plus.unsplash.com/premium_photo-1770413128926-d8a75008e9f3?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1769708526202-247e1fe5691f?q=80&w=2675&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 3",
    price: 35.0,
    stars: 4,
    reviews: 443,
    label: "best seller",
  },
  {
    id: id++,
    images: {
      url1: "https://plus.unsplash.com/premium_photo-1770413128926-d8a75008e9f3?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1769708526202-247e1fe5691f?q=80&w=2675&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 4",
    price: 13.0,
    stars: 5,
    reviews: 4113,
    label: "best seller",
    discount: 5,
  },
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1769670172608-f741dd969509?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1761839257647-df30867afd54?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 5",
    price: 54.0,
    stars: 2,
    reviews: 145,
    label: "best seller",
  },
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1769540209459-ae620b0390ce?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1769784496637-252665a3b370?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 6",
    price: 76.0,
    stars: 5,
    reviews: 14789,
    label: "best seller",
    discount: 15,
  },
  {
    id: id++,
    images: {
      url1: "https://plus.unsplash.com/premium_photo-1771417317084-9e1b654b6d32?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1769881846576-959f7e84ce32?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 7",
    price: 154.0,
    stars: 4,
    reviews: 14588,
    label: "best seller",
  },
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1770112854553-4f496e5e911d?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1770101178790-a3de146d180b?q=80&w=1315&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 8",
    price: 26.0,
    stars: 5,
    reviews: 12000,
    label: "best seller",
  },
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1761839258605-d1b118266ccc?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1770069978018-e2916fffb3fa?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 9",
    price: 254.0,
    stars: 4,
    reviews: 87345,
    label: "best seller",
    discount: 20,
  },
  {
    id: id++,
    images: {
      url1: "https://images.unsplash.com/photo-1770419252624-e14e9f9de640?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      url2: "https://images.unsplash.com/photo-1771308457683-eef03842c1ed?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    title: "Product 10",
    price: 10.0,
    stars: 3,
    reviews: 899,
    label: "best seller",
  },
];

const MOBILE_BREAKPOINT = 640;
const MOBILE_INITIAL_COUNT = 4;

class BestSellersSection extends HTMLElement {
  connectedCallback() {
    this.abortController = new AbortController();
    const { signal } = this.abortController;

    this.productCardsContainer = document.getElementById(
      "product-cards-container",
    );
    this.showMoreBtn = document.getElementById("show-more-btn");
    const isMobile = window.matchMedia(
      `(max-width: ${MOBILE_BREAKPOINT}px)`,
    ).matches;

    if (isMobile) {
      this.addProductCards(PRODUCTS.slice(0, MOBILE_INITIAL_COUNT));
      this.showMoreBtn?.addEventListener(
        "click",
        () => this.loadMoreProducts(),
        { signal },
      );
    } else {
      this.addProductCards(PRODUCTS);
    }
  }

  disconnectedCallback() {
    this.abortController?.abort();
  }

  loadMoreProducts() {
    const remaining = PRODUCTS.slice(MOBILE_INITIAL_COUNT);
    this.addProductCards(remaining, { animate: true });
    this.showMoreBtn?.classList.add("hidden");
  }

  // We would not need to do most of things below on Shopify, because we would describe everything in Liquid and iterate throuh products to get the same result
  buildProductCard(product, options = {}) {
    const productCard = document.createElement("div");
    productCard.classList.add("sm:w-[355px]", "sm:min-w-[355px]");

    const productInfo = document.createElement("div");
    const productTitle = document.createElement("h2");
    const productPrice = document.createElement("p");
    const productImage = document.createElement("img");
    const productReviewContainer = document.createElement("div");
    const productStars = document.createElement("div");
    const productReviews = document.createElement("p");
    const productLabel = document.createElement("span");

    let productDiscount = null;

    if (product.discount != null) {
      productDiscount = document.createElement("span");
      productDiscount.classList.add(
        "absolute",
        "top-3",
        "right-3",
        "size-fit",
        "text-white",
        "bg-[#5C7962]",
        "border",
        "border-black",
        "rounded-[100px]",
        "text-[8px]",
        "sm:text-[10px]",
        "font-normal",
        "py-[4px]",
        "px-[8px]",
      );
      productDiscount.innerText = `save ${product.discount}%`.toUpperCase();
    }

    productInfo.classList.add("flex", "flex-col", "gap-[10px]", "px-[12px]");
    productCard.classList.add(
      "relative",
      "col-span-1",
      "flex",
      "flex-col",
      "gap-[16px]",
      "pb-[8px]",
      "sm:pb-[16px]",
    );
    productTitle.classList.add("font-normal", "text-[18px]", "tracking-[3%]");
    productPrice.classList.add("font-medium", "text-[16px]", "tracking-[0%]");
    productReviewContainer.classList.add("flex", "gap-[4px]", "items-center");
    productStars.classList.add("flex");
    productReviews.classList.add(
      "text-[#707070]",
      "text-[12px]",
      "font-normal",
    );
    productImage.classList.add(
      "w-[355px]",
      "aspect-square",
      "rounded-sm",
      "object-cover",
      "cursor-pointer",
    );
    productLabel.classList.add(
      "absolute",
      "border-black",
      "bg-white",
      "top-3",
      "left-3",
      "size-fit",
      "border",
      "rounded-[100px]",
      "text-[8px]",
      "sm:text-[10px]",
      "font-normal",
      "py-[4px]",
      "px-[8px]",
    );
    productCard.setAttribute("id", product.id);
    productCard.setAttribute("tabindex", "0");
    if (options.animate) {
      productCard.setAttribute("data-animate-in", "");
      productCard.classList.add(
        "opacity-0",
        "transition-opacity",
        "duration-300",
      );
    }

    productTitle.innerText = product.title.toUpperCase();
    productPrice.innerText = `$${product.price.toFixed(2)}`;
    productLabel.innerText = product.label.toUpperCase();

    productStars.innerHTML = this.getStarsHtml(product);
    productReviews.innerText = `${product.reviews.toLocaleString()} Reviews`;
    productImage.setAttribute("src", product.images.url1);

    productReviewContainer.append(productStars);
    productReviewContainer.append(productReviews);
    productInfo.append(productTitle);
    productInfo.append(productReviewContainer);
    productInfo.append(productPrice);
    productCard.append(productLabel);
    if (productDiscount) productCard.append(productDiscount);
    productCard.append(productImage);
    productCard.append(productInfo);
    this.productCardsContainer.append(productCard);

    if (options.animate) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          productCard.classList.add("opacity-100");
          productCard.removeAttribute("data-animate-in");
        });
      });
    }

    const { signal } = this.abortController;
    productImage.addEventListener(
      "pointerenter",
      () => this.setNextImage(product),
      { signal },
    );
    productImage.addEventListener(
      "pointerleave",
      () => this.resetImage(product),
      { signal },
    );
    productCard.addEventListener(
      "focus",
      () => this.setNextImage(product),
      { signal },
    );
    productCard.addEventListener(
      "blur",
      () => this.resetImage(product),
      { signal },
    );
  }

  getStarsHtml(product) {
    const starPath =
      "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";
    const fullStarSvg = `<svg class="w-3 h-3" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="${starPath}"/></svg>`;
    const fullStars = Math.floor(product.stars);
    const decimalPart = product.stars % 1;
    let starsHtml = fullStarSvg.repeat(fullStars);

    if (decimalPart > 0) {
      const gradientId = `star-gradient-${product.id}`;
      starsHtml += `<svg class="w-3 h-3" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="currentColor"/><stop offset="${decimalPart}" stop-color="currentColor"/><stop offset="${decimalPart}" stop-color="#707070"/><stop offset="1" stop-color="#707070"/></linearGradient></defs><path fill="url(#${gradientId})" d="${starPath}"/></svg>`;
    }

    return starsHtml;
  }

  setNextImage(product) {
    const card = document.getElementById(`${product.id}`);
    const currentImage = card?.querySelector("img");
    currentImage.setAttribute("src", product.images.url2);
  }

  resetImage(product) {
    const card = document.getElementById(String(product.id));
    const currentImage = card?.querySelector("img");
    currentImage?.setAttribute("src", product.images.url1);
  }

  addProductCards(products, options = {}) {
    for (const product of products) {
      this.buildProductCard(product, options);
    }
  }
}

if (!customElements.get("best-sellers-section")) {
  customElements.define("best-sellers-section", BestSellersSection);
}
