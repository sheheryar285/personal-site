import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// GitHub Pages serves 404.html for deep links; it is a copy of index.html, so
// the router simply picks up the real URL here.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
