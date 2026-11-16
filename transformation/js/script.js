// The page has two identities: a measured digital profile and a more complex human self.
const revealButton = document.getElementById("revealButton");
const returnButton = document.getElementById("returnButton");
const modeLabel = document.getElementById("modeLabel");
const humanScreen = document.querySelector(".human-screen");

function showHumanIdentity() {
  document.body.classList.add("is-human");
  modeLabel.textContent = "MODE 02 / HUMAN";
  revealButton.setAttribute("aria-pressed", "true");
  returnButton.setAttribute("aria-pressed", "true");
  humanScreen.setAttribute("aria-hidden", "false");
  document.title = "The Other Side of Me — Human Mode";
}

function showDigitalProfile() {
  document.body.classList.remove("is-human");
  modeLabel.textContent = "MODE 01 / PROFILE";
  revealButton.setAttribute("aria-pressed", "false");
  returnButton.setAttribute("aria-pressed", "false");
  humanScreen.setAttribute("aria-hidden", "true");
  document.title = "The Other Side of Me — Identity Study";
}

revealButton.addEventListener("click", showHumanIdentity);
returnButton.addEventListener("click", showDigitalProfile);
