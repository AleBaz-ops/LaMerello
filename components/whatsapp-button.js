const scriptUrl = document.currentScript?.src;
const stylesheetUrl = scriptUrl
  ? new URL("whatsapp-button.css", scriptUrl).href
  : new URL("whatsapp-button.css", document.baseURI).href;

class LaMerelloWhatsappButton extends HTMLElement {
  static get observedAttributes() {
    return ["phone", "message", "label"];
  }

  connectedCallback() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
    }
    this.render();
  }

  attributeChangedCallback() {
    if (this.shadowRoot) {
      this.render();
    }
  }

  render() {
    const phone = (this.getAttribute("phone") || "").replace(/\D/g, "");
    const label = this.getAttribute("label") || "Escribinos por WhatsApp";
    const message = this.getAttribute("message") || "";
    const phoneIsValid = /^\d{8,15}$/.test(phone);

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="${escapeHtml(stylesheetUrl)}">
      ${phoneIsValid
        ? `<a target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.5-4.9a8.4 8.4 0 1 1 16-3.9Z"></path><path d="M8.2 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.3-.1.5.3.6.8 1.1 1.3 1.5.6.4 1.1.7 1.6.9.2.1.4 0 .5-.1l.7-.8c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.4 0 .2 0 .8-.4 1.2-.4.4-1.1.7-1.8.7-.6 0-1.4-.2-2.2-.6-.9-.4-1.8-1-2.6-1.8-.7-.6-1.2-1.4-1.6-2.1-.4-.8-.5-1.5-.5-2 0-.6.3-1.1.6-1.4Z"></path></svg><slot>${escapeHtml(label)}</slot></a>`
        : `<span role="alert">Configurá un teléfono de WhatsApp válido</span>`}
    `;

    if (phoneIsValid) {
      const link = this.shadowRoot.querySelector("a");
      const query = message ? `?text=${encodeURIComponent(message)}` : "";
      link.href = `https://wa.me/${phone}${query}`;
    } else {
      console.error("<la-merello-whatsapp> requiere un teléfono internacional de 8 a 15 dígitos.");
    }
  }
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

if (!customElements.get("la-merello-whatsapp")) {
  customElements.define("la-merello-whatsapp", LaMerelloWhatsappButton);
}
