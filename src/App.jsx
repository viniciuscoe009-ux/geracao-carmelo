
import { Routes, Route } from "react-router-dom";
import { Images, CalendarDays, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import Header from "./components/Header";
import LinkCard from "./components/LinkCard";
import Footer from "./components/Footer";
import Galeria from "./pages/Galeria";

import "./styles/global.css";

function Home() {
  const links = [
    {
      title: "Galeria",
      icon: Images,
      url: "/galeria",
    },
    {
      title: "WhatsApp",
      icon: FaWhatsapp,
      url: "",
    },
    {
      title: "Nossos encontros",
      icon: CalendarDays,
      url: "",
    },
    
     {
  title: "Localização da igreja",
  icon: MapPin,
  url: "https://www.google.com/maps/search/?api=1&query=Av.+Antonelo+da+Messina,+772,+Jardim+Guapira,+São+Paulo+-+SP,+02318-000",
},
  ];

  return (
    <main className="page">
      <div className="container">
        <Header />

        <section className="links" aria-label="Links oficiais">
          {links.map((link) => (
            <LinkCard
              key={link.title}
              title={link.title}
              icon={link.icon}
              url={link.url}
            />
          ))}
        </section>

        <Footer />
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/galeria" element={<Galeria />} />
    </Routes>
  );
}

export default App;
