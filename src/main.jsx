import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import AppRoutes from "./Routes";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

// Halaman portofolio sudah berisi HTML dari proses build; undangan belum.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
