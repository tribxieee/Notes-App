const notesData = [
  {
    id: 1,
    title: "Belajar Web Component",
    body: "Custom element itu powerful banget.",
    createdAt: "2026-02-26"
  },
  {
    id: 2,
    title: "Belajar JavaScript",
    body: "JavaScript itu sangat fleksibel.",
    createdAt: "2026-02-26"
  }
];

/* APP BAR */
class AppBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="app-header">
        <h1>My Notes Space</h1>
        <p class="subtitle">Capture your thoughts everyday</p>
      </header>
    `;
  }
}
customElements.define("app-bar", AppBar);

/* NOTE ITEM */
class NoteItem extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute("title");
    const body = this.getAttribute("body");
    const date = this.getAttribute("date");

    this.innerHTML = `
      <div class="note-card">
        <div class="note-header">
          <h3>${title}</h3>
          <span class="note-date">${date}</span>
        </div>
        <p>${body}</p>
      </div>
    `;
  }
}
customElements.define("note-item", NoteItem);

/* NOTES LIST */
class NotesList extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = "";
    notesData.forEach(note => {
      const item = document.createElement("note-item");
      item.setAttribute("title", note.title);
      item.setAttribute("body", note.body);
      item.setAttribute("date", note.createdAt);
      this.appendChild(item);
    });
  }
}
customElements.define("notes-list", NotesList);

/* NOTE FORM */
class NoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form id="noteForm">
        <input type="text" id="title" placeholder="Judul Catatan" required />
        <textarea id="body" rows="4" placeholder="Tulis isi catatan..." required></textarea>
        <small id="errorMsg" class="error"></small>
        <button type="submit">Tambah Catatan</button>
      </form>
    `;

    const form = this.querySelector("#noteForm");
    const titleInput = this.querySelector("#title");
    const bodyInput = this.querySelector("#body");
    const errorMsg = this.querySelector("#errorMsg");

    titleInput.addEventListener("input", () => {
      if (titleInput.value.length < 3) {
        errorMsg.textContent = "Judul minimal 3 karakter";
      } else {
        errorMsg.textContent = "";
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (titleInput.value.length < 3) return;

      const newNote = {
        id: Date.now(),
        title: titleInput.value,
        body: bodyInput.value,
        createdAt: new Date().toLocaleDateString()
      };

      notesData.unshift(newNote);
      document.querySelector("notes-list").render();
      form.reset();
    });
  }
}
customElements.define("note-form", NoteForm);