import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

const handleLoad = () => {
  if (window.location.hash !== "#/") {
    window.location.hash = "#/";
  }
};
window.addEventListener("load", handleLoad);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
