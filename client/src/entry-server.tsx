import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";

export function render(hasResumePdf: boolean): string {
  return renderToString(
    <StrictMode>
      <App hasResumePdf={hasResumePdf} />
    </StrictMode>
  );
}
