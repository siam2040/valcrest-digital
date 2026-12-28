import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Every page opens at the top; the transitions handle scroll position themselves.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

createRoot(document.getElementById("root")!).render(<App />);
