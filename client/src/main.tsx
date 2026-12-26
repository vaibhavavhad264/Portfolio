import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/index.css";
import { App } from "./App";

const rootEl = document.getElementById("root")!;
const hasPrerenderedContent =
  rootEl.hasChildNodes() &&
  !rootEl.innerHTML.includes("<!--APP_HTML-->") &&
  rootEl.innerHTML.trim().length > 0;
const hasResumeAttr = rootEl.getAttribute("data-has-resume");
const hasResumePdf = hasResumeAttr === "false" ? false : true;

const app = (
  <StrictMode>
    <App hasResumePdf={hasResumePdf} />
  </StrictMode>
);

if (hasPrerenderedContent) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
