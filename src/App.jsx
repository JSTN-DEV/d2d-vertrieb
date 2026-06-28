import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { ScrollProgress } from "./components/effects.jsx";
import Home from "./pages/Home.jsx";
import Partner from "./pages/Partner.jsx";
import About from "./pages/About.jsx";
import Bewerben from "./pages/Bewerben.jsx";
import Legal from "./pages/Legal.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/ueber-uns" element={<About />} />
          <Route path="/bewerben" element={<Bewerben />} />
          <Route
            path="/impressum"
            element={
              <Legal
                title="Impressum"
                intro="Angaben gemäß § 5 TMG. Dies ist eine Platzhalterseite."
              />
            }
          />
          <Route
            path="/datenschutz"
            element={
              <Legal
                title="Datenschutz"
                intro="Informationen zum Datenschutz. Dies ist eine Platzhalterseite."
              />
            }
          />
          <Route
            path="*"
            element={
              <Legal
                title="Seite nicht gefunden"
                intro="Die aufgerufene Seite existiert leider nicht."
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
