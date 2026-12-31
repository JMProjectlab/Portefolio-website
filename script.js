document.getElementById("year").textContent = new Date().getFullYear();

const CONTACT_EMAIL = "jimmy.mieuzet@gmail.com";
const form = document.getElementById("request-form");
const note = document.getElementById("form-note");
const fallback = document.getElementById("form-fallback");
const fallbackText = document.getElementById("form-fallback-text");
const copyButton = document.getElementById("form-copy");
const copyNote = document.getElementById("form-copy-note");

// Construit le message une seule fois : le mailto et le texte à copier
// disent exactement la même chose.
function buildRequest() {
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const appName = form.elements["app-name"].value.trim();
  const description = form.elements.description.value.trim();

  const subject = `Nouvelle idée d'application${appName ? " : " + appName : ""}`;
  const body =
    `Nom : ${name}\n` +
    `Email : ${email}\n` +
    (appName ? `Projet : ${appName}\n` : "") +
    `\nDescription :\n${description}`;

  return { subject, body };
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const { subject, body } = buildRequest();

  // Le texte de repli porte le destinataire et l'objet : collé dans n'importe
  // quel webmail, il part sans que le visiteur ait à rien reconstituer.
  fallbackText.value =
    `À : ${CONTACT_EMAIL}\n` +
    `Objet : ${subject}\n\n` +
    body;

  // Le repli s'affiche toujours. On ne peut pas savoir depuis le navigateur si
  // le logiciel de messagerie s'est ouvert : annoncer qu'il va s'ouvrir, puis
  // ne rien proposer d'autre, c'est perdre la demande en silence.
  note.textContent = "";
  fallback.hidden = false;
  copyNote.textContent = "";

  window.location.href =
    `mailto:${CONTACT_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  fallback.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

copyButton.addEventListener("click", async () => {
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(fallbackText.value);
      copied = true;
    } catch (err) {
      copied = false;
    }
  }

  if (!copied) {
    // Repli du repli : sélection + execCommand, qui marche encore sur les
    // navigateurs sans API presse-papiers et hors contexte sécurisé.
    fallbackText.focus();
    fallbackText.select();
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
  }

  copyNote.textContent = copied
    ? "Message copié. Collez-le dans un e-mail adressé à " + CONTACT_EMAIL + "."
    : "La copie automatique a échoué. Sélectionnez le texte ci-dessus et copiez-le à la main.";
});
