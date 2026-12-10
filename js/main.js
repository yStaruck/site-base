// Tiny ES module: no dependencies, no build step.

/** Toggle the mobile menu and keep aria-expanded in sync. */
function initNav() {
  const toggle = document.querySelector(".nav__toggle");
  const list = document.getElementById("menu");
  if (!toggle || !list) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    list.dataset.open = String(open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close with Escape and return focus to the button.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close after choosing a link (mobile).
  list.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) setOpen(false);
  });
}

/** Keep the footer year current. */
function initYear() {
  const el = document.getElementById("ano");
  if (el) el.textContent = String(new Date().getFullYear());
}

/** Basic client-side validation with accessible messages. */
function initContactForm() {
  const form = document.getElementById("form-contato");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";

    let firstInvalid = null;
    for (const field of form.querySelectorAll("[required]")) {
      const invalid = !field.checkValidity();
      field.setAttribute("aria-invalid", String(invalid));
      if (invalid && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      status.textContent = "Preencha os campos obrigatórios corretamente.";
      firstInvalid.focus();
      return;
    }

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      status.textContent = "Mensagem enviada. Obrigado!";
    } catch {
      status.textContent = "Não foi possível enviar agora. Tente novamente em instantes.";
    }
  });
}

initNav();
initYear();
initContactForm();
