/* Lumière clinique éditoriale: point d’entrée minimal, typographie et CSS natifs chargés globalement. */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
