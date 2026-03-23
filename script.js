const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

const form = document.getElementById("lead-form");
const formMsg = document.getElementById("form-msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const nome = data.get("nome")?.toString().trim();
  const whatsapp = data.get("whatsapp")?.toString().trim();
  const segmento = data.get("segmento")?.toString().trim();

  if (!nome || !whatsapp || !segmento) {
    formMsg.textContent = "Preencha todos os campos.";
    return;
  }

  // Aqui voc�� pode integrar com Formspree, Supabase, Zapier, etc.
  formMsg.textContent = "Recebido! Vamos entrar em contato em breve.";
  form.reset();
});