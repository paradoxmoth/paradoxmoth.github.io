import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { Archive } from "./pages/Archive";
import { DevIllustrations } from "./pages/DevIllustrations";
import { NotFound } from "./pages/NotFound";
import { Today } from "./pages/Today";
import { TopicDetail } from "./pages/TopicDetail";
import { LangProvider } from "./state/LangContext";

/** Start each page at the top, like turning to a new page. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Braces matter: newer browsers return a Promise from scrollTo, which React would treat as a cleanup.
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/d/:date" element={<TopicDetail />} />
          {import.meta.env.DEV && <Route path="/dev/illustrations" element={<DevIllustrations />} />}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LangProvider>
  );
}
