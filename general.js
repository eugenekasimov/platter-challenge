class BestSellersSection extends HTMLElement {
  connectedCallback() {
    console.log(this);
  }
}

if (!customElements.get("best-sellers-section")) {
  customElements.define("best-sellers-section", BestSellersSection);
}
