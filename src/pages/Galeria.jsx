
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
} from "lucide-react";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import Footer from "../components/Footer";
import "../styles/galeria.css";

gsap.registerPlugin(useGSAP);

// Importação automática das imagens, incluindo subpastas

const arquivos = import.meta.glob(
  "../assets/img/galeria/**/*.{webp,jpg,jpeg,png,avif,WEBP,JPG,JPEG,PNG,AVIF}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Organização das imagens

const imagens = Object.entries(arquivos)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);

// Verificação no console

console.log("Imagens encontradas:", arquivos);
console.log("Total de imagens:", imagens.length);

export default function Galeria() {
  const [fotoAtiva, setFotoAtiva] = useState(null);

  const galeriaRef = useRef(null);
  const modalRef = useRef(null);
  const ultimoBotao = useRef(null);

  const modalAberto = fotoAtiva !== null;

  // Fechar fotografia

  function fecharFoto() {
    setFotoAtiva(null);
  }

  // Próxima fotografia

  function proximaFoto() {
    setFotoAtiva((anterior) => {
      if (anterior === null || imagens.length === 0) {
        return anterior;
      }

      return (anterior + 1) % imagens.length;
    });
  }

  // Fotografia anterior

  function fotoAnterior() {
    setFotoAtiva((anterior) => {
      if (anterior === null || imagens.length === 0) {
        return anterior;
      }

      return (
        (anterior - 1 + imagens.length) % imagens.length
      );
    });
  }

  // Animações de entrada

  useGSAP(
    () => {
      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      gsap.from(".galeria-header", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".foto-card", {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.04,
        ease: "power2.out",
      });
    },
    { scope: galeriaRef }
  );

  // Retornar ao topo ao abrir a galeria

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Controle do modal

  useEffect(() => {
    if (!modalAberto) return;

    const modal = modalRef.current;

    if (!modal.open) {
      modal.showModal();
    }

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function teclado(event) {
      if (event.key === "ArrowRight") {
        proximaFoto();
      }

      if (event.key === "ArrowLeft") {
        fotoAnterior();
      }
    }

    window.addEventListener("keydown", teclado);

    return () => {
      if (modal.open) {
        modal.close();
      }

      document.body.style.overflow =
        overflowAnterior;

      window.removeEventListener(
        "keydown",
        teclado
      );

      ultimoBotao.current?.focus();
    };
  }, [modalAberto]);

  return (
    <main
      className="galeria-page"
      ref={galeriaRef}
    >
      <div className="galeria-container">

        {/* Botão de retorno */}

        <Link to="/" className="voltar-link">
          <ArrowLeft size={20} />

          Voltar ao início
        </Link>

        {/* Cabeçalho */}

        <header className="galeria-header">
          <span className="galeria-label">
            GERAÇÃO CARMELO
          </span>

          <h1>Nossa galeria.</h1>

          <p>
            Momentos que marcaram nossa caminhada
            na fé.
          </p>

          <span className="galeria-contador">
            {imagens.length} fotografias
          </span>
        </header>

        {/* Grade de fotografias */}

        <section
          className="galeria-grid"
          aria-label="Fotografias dos encontros"
        >
          {imagens.map((imagem, index) => (
            <button
              type="button"
              className="foto-card"
              key={imagem}
              onClick={(event) => {
                ultimoBotao.current =
                  event.currentTarget;

                setFotoAtiva(index);
              }}
              aria-label={`Ampliar fotografia ${index + 1}`}
            >
              <img
                src={imagem}
                alt={`Registro da Geração Carmelo ${index + 1}`}
                loading={index < 6 ? "eager" : "lazy"}
                decoding="async"
                onError={() => {
                  console.error(
                    "Erro ao carregar imagem:",
                    imagem
                  );
                }}
              />

              <div className="foto-overlay">
                <Expand size={24} />
              </div>
            </button>
          ))}
        </section>

        {/* Caso não existam imagens */}

        {imagens.length === 0 && (
          <p className="galeria-vazia">
            Em breve, novos registros dos nossos
            encontros.
          </p>
        )}

        <Footer />
      </div>

      {/* Modal de visualização */}

      <dialog
        ref={modalRef}
        className="foto-modal"
        aria-label="Visualização da fotografia"
        onCancel={(event) => {
          event.preventDefault();
          fecharFoto();
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            fecharFoto();
          }
        }}
      >
        {modalAberto && (
          <>
            {/* Botão fechar */}

            <button
              type="button"
              className="modal-fechar"
              onClick={fecharFoto}
              aria-label="Fechar fotografia"
              autoFocus
            >
              <X size={28} />
            </button>

            <div className="modal-conteudo">

              {/* Fotografia anterior */}

              <button
                type="button"
                className="modal-navegacao"
                onClick={fotoAnterior}
                aria-label="Fotografia anterior"
              >
                <ChevronLeft size={30} />
              </button>

              {/* Imagem ampliada */}

              <img
                className="modal-imagem"
                src={imagens[fotoAtiva]}
                alt={`Fotografia ${fotoAtiva + 1} ampliada`}
              />

              {/* Próxima fotografia */}

              <button
                type="button"
                className="modal-navegacao"
                onClick={proximaFoto}
                aria-label="Próxima fotografia"
              >
                <ChevronRight size={30} />
              </button>
            </div>

            {/* Contador de fotografias */}

            <span
              className="modal-contador"
              aria-live="polite"
            >
              {fotoAtiva + 1} / {imagens.length}
            </span>
          </>
        )}
      </dialog>
    </main>
  );
}
