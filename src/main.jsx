import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";


const fallbackRoute = sessionStorage.getItem("github-pages-route");
if (fallbackRoute) {
  sessionStorage.removeItem("github-pages-route");
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  const route = fallbackRoute.startsWith("/") ? fallbackRoute : `/${fallbackRoute}`;
  window.history.replaceState(null, "", `${basePath}${route}`);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
