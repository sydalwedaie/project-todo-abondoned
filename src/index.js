import "./assets/modern-normalize.css";
import "./assets/reset.css";
import "./index.css";
import "./template.html";
import Controller from "./scripts/controller.js";

const controller = new Controller();
controller.init();
window.model = controller.model; // for testing only
