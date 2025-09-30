class MyShadowComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    // Fetch and add CSS
    fetch('/window/window.css')
      .then(response => response.text())
      .then(styles => {
        const style = document.createElement('style');
        style.textContent = styles;
        this.shadowRoot.appendChild(style);
      })
      .catch(console.error); // Log errors in fetching/applying CSS

    // Fetch and add HTML
    fetch('/window/window.html')
      .then(response => response.text())
      .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        this.shadowRoot.appendChild(doc.body.firstChild);
      })
      .catch(console.error); // Log errors in fetching/applying HTML
  }
}

customElements.define('my-shadow-component', MyShadowComponent);
