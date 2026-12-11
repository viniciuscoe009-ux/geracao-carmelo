
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    X
} from "lucide-react";

import Footer from "../components/Footer";
import "../styles/galeria.css";

const arquivos = import.meta.glob(
    "../assets/img/galeria/**/*.{webp,jpg,jpeg,png,avif,WEBP,JPG,JPEG,PNG,AVIF}",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

const imagens = Object.entries(arquivos)
    .sort(([a], [b]) =>
        a.localeCompare(b, "pt-BR", { numeric: true })
    )
    .map(([, url]) => url);

export default function Galeria() {
    const [fotoAtual, setFotoAtual] = useState(null);

    const fecharRef = useRef(null);
    const fotoSelecionadaRef = useRef(null);

    const modalAberto = fotoAtual !== null;

    function abrirFoto(index, event) {
        fotoSelecionadaRef.current = event.currentTarget;
        setFotoAtual(index);
    }

    function fecharFoto() {
        setFotoAtual(null);
    }

    function proximaFoto() {
        setFotoAtual((anterior) =>
            (anterior + 1) % imagens.length
        );
    }

    function fotoAnterior() {
        setFotoAtual((anterior) =>
            (anterior - 1 + imagens.length) % imagens.length
        );
    }

    useEffect(() => {
        if (!modalAberto) return;

        const overflowAnterior = document.body.style.overflow;

        document.body.style.overflow = "hidden";
        fecharRef.current?.focus();

        function teclado(event) {
            if (event.key === "Escape") {
                setFotoAtual(null);
            }

            if (event.key === "ArrowRight") {
                setFotoAtual((anterior) =>
                    (anterior + 1) % imagens.length
                );
            }

            if (event.key === "ArrowLeft") {
                setFotoAtual((anterior) =>
                    (anterior - 1 + imagens.length) % imagens.length
                );
            }

            if (event.key === "Tab") {
                const botoes = Array.from(
                    document.querySelectorAll(
                        ".gallery-modal button"
                    )
                );

                const primeiro = botoes[0];
                const ultimo = botoes[botoes.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === primeiro
                ) {
                    event.preventDefault();
                    ultimo?.focus();
                } else if (
                    !event.shiftKey &&
                    document.activeElement === ultimo
                ) {
                    event.preventDefault();
                    primeiro?.focus();
                }
            }
        }

        window.addEventListener("keydown", teclado);

        return () => {
            document.body.style.overflow = overflowAnterior;
            window.removeEventListener("keydown", teclado);
            fotoSelecionadaRef.current?.focus();
        };
    }, [modalAberto]);

    return (
        <main className="gallery-page">

            <nav className="gallery-navigation">

                <Link
                    to="/"
                    className="back-button"
                >
                    <ArrowLeft size={16} />
                    Voltar
                </Link>

                <span className="gallery-brand">
                    Geração Carmelo
                </span>

            </nav>

            <header className="gallery-header">

                <span className="profile-eyebrow">
                    Nossa história em imagens
                </span>

                <h1>Memórias.</h1>

                <p>
                    Momentos de fé, amizade e comunhão.
                    <br />
                    Cada encontro faz parte da nossa história.
                </p>

                <span className="gallery-counter">
                    {imagens.length} fotografias
                </span>

            </header>

            {imagens.length === 0 && (
                <p className="gallery-empty">
                    Nenhuma fotografia disponível no momento.
                </p>
            )}

            <section
                className="gallery-grid"
                aria-label="Fotografias dos encontros"
            >
                {imagens.map((imagem, index) => (
                    <button
                        key={imagem}
                        type="button"
                        className="gallery-item"
                        onClick={(event) =>
                            abrirFoto(index, event)
                        }
                        aria-label={`Ampliar fotografia ${index + 1}`}
                    >
                        <img
                            src={imagem}
                            alt={`Registro da Geração Carmelo ${index + 1}`}
                            loading="lazy"
                            decoding="async"
                        />
                    </button>
                ))}
            </section>

            <Footer />

            {modalAberto && (
                <div
                    className="gallery-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Visualização de fotografia"
                    onClick={(event) => {
                        if (
                            event.target ===
                            event.currentTarget
                        ) {
                            fecharFoto();
                        }
                    }}
                >

                    <button
                        ref={fecharRef}
                        className="modal-button modal-close"
                        onClick={fecharFoto}
                        aria-label="Fechar fotografia"
                    >
                        <X size={23} />
                    </button>

                    <button
                        className="modal-button modal-prev"
                        onClick={fotoAnterior}
                        aria-label="Fotografia anterior"
                    >
                        <ChevronLeft size={25} />
                    </button>

                    <img
                        className="modal-image"
                        src={imagens[fotoAtual]}
                        alt={`Fotografia ${fotoAtual + 1}`}
                    />

                    <button
                        className="modal-button modal-next"
                        onClick={proximaFoto}
                        aria-label="Próxima fotografia"
                    >
                        <ChevronRight size={25} />
                    </button>

                    <span
                        className="modal-counter"
                        aria-live="polite"
                    >
                        {fotoAtual + 1} / {imagens.length}
                    </span>

                </div>
            )}

        </main>
    );
}
