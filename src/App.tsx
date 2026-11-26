import { BrowserRouter, Route, Routes } from "react-router";
import { Today } from "./pages/Today";
import { LangProvider } from "./state/LangContext";

// M3 adds /archive and /d/:date.
export function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="*" element={<Today />} />
        </Routes>
      </BrowserRouter>
    </LangProvider>
  );
}
