// IRÉLLE waitlist: the only file the owner needs to edit.
// brand     : brand name shown on the page (the name may still change after the PDKI check).
// whatsapp  : owner's WhatsApp number in international format without "+", e.g. "62812xxxxxxx". Leave "" to hide.
// endpoint  : URL that receives form data when the page is hosted publicly
//             (e.g. a Google Apps Script web app, see google-apps-script.gs). Leave "" for local preview:
//             the page then sends to /api/waitlist on node server.js.
window.IRELLE_CONFIG = {
  brand: "IRÉLLE",
  tagline: "A Quiet Kind of Luxury.",
  whatsapp: "",
  instagram: "",
  endpoint: "https://script.google.com/macros/s/AKfycbyMO-KU1djheE6K7sQvuhCAJnKABs2LgVs3akD16FBusteyduLA0IMyk6BN43oP7dw2aw/exec"
};
