
const MOBIFLOW = {
  version: "1.0.0",
  size: "1.8 mo",
  apk: "downloads/mobiflow.apk"
};

// Affichage des informations
document.getElementById("version").textContent =
  MOBIFLOW.version;

document.getElementById("size").textContent =
  MOBIFLOW.size;

document.getElementById("year").textContent =
  new Date().getFullYear();

// Lien de téléchargement
const button = document.getElementById("downloadBtn");

button.href = MOBIFLOW.apk;
button.download = "MOBIFLOW.apk";
