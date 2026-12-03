import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { Option } from "effect";

const root = Option.fromNullOr(document.getElementById("root"));

Option.match(root, {
  onNone: () => "No root component provided!",
  onSome: (r) =>
    createRoot(r).render(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
});
