import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./styles/globals.css";

// Note: intentionally not wrapping in <StrictMode>. React's dev-only double
// render/effect invocation was racing with framer-motion's DOM-manipulating
// layout animations (shared layoutId + AnimatePresence), causing an
// intermittent "Failed to execute 'removeChild' on 'Node'" crash on route
// changes. Production builds never double-invoke, so this only affected the
// dev server experience — removing it here trades that extra dev-time
// safety net for a stable local preview.
createRoot(document.getElementById("root")!).render(<App />);
