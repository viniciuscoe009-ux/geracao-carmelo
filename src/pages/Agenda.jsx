
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin
} from "lucide-react";

import Calendario from "../components/Calendario";
import Footer from "../components/Footer";

import {
    useEventos,
    dataLocal,
    dataEvento,
    formatarData,
    formatarHorario
} from "../services/agendaService";

import "../styles/agenda.css";

export default function Agenda() {

    const hoje = dataLocal();

    const [mesAtual, setMesAtual] = useState(
        () => new Date(`${hoje}T12:00:00`)
    );

    const [selecionado, setSelecionado] =
        useState(hoje);

    const ano = mesAtual.getFullYear();
    const mes = mesAtual.getMonth();

    function primeiroDiaDoMes(deslocamento = 0) {
        const data = new Date(
            ano,
            mes + deslocamento,
            1
        );

        const y = data.getFullYear();

        const m = String(
            data.getMonth() + 1
        ).padStart(2, "0");

        return `${y}-${m}-01T00:00:00-03:00`;
    }

    const { eventos, carregando, erro } = useEventos(
        primeiroDiaDoMes(),
        primeiroDiaDoMes(1)
    );

    const eventosSelecionados = eventos.filter(
        evento => dataEvento(evento) === selecionado
    );

    function mudarMes(direcao) {
        setMesAtual(
            new Date(ano, mes + direcao, 1)
        );

        setSelecionado(null);
    }

    function voltarHoje() {
        setMesAtual(new Date(`${hoje}T12:00:00`));
        setSelecionado(hoje);
    }

    return (
        <main className="agenda-page">

            <nav className="agenda-navigation">

                <Link
                    to="/"
                    className="agenda-back"
                >
                    <ArrowLeft size={17} />
                    Voltar
                </Link>

                <span>
                    Geração Carmelo
                </span>

            </nav>

            <header className="agenda-header">

                <span className="profile-eyebrow">
                    Nossa programação
                </span>

                <h1>Nossos encontros.</h1>

                <p>
                    Momentos de fé, amizade e comunhão.
                    <br />
                    Confira nossa programação.
                </p>

                <button
                    type="button"
                    className="today-button"
                    onClick={voltarHoje}
                >
                    <CalendarDays size={16} />
                    Voltar para hoje
                </button>

            </header>

            <Calendario
                mes={mes}
                ano={ano}
                eventos={eventos}
                selecionado={selecionado}
                hoje={hoje}
                onSelecionar={setSelecionado}
                onMudarMes={mudarMes}
            />

            <section
                className="agenda-results"
                aria-live="polite"
            >

                {selecionado && (
                    <span className="selected-date">
                        {formatarData(selecionado)}
                    </span>
                )}

                {carregando ? (

                    <div className="event-empty">
                        <h2>Carregando agenda...</h2>
                        <p>
                            Consultando os encontros.
                        </p>
                    </div>

                ) : erro ? (

                    <div className="event-empty">
                        <h2>Agenda indisponível.</h2>
                        <p>
                            Não foi possível carregar a
                            programação. Tente novamente
                            mais tarde.
                        </p>
                    </div>

                ) : eventosSelecionados.length > 0 ? (

                    eventosSelecionados.map(evento => (
                        <article
                            className="confirmed-event"
                            key={evento.id}
                        >

                            <span className="event-status">
                                Encontro confirmado
                            </span>

                            <h2>{evento.summary}</h2>

                            <div className="event-details">

                                <div>
                                    <CalendarDays size={18} />
                                    {formatarData(
                                        dataEvento(evento)
                                    )}
                                </div>

                                <div>
                                    <Clock size={18} />
                                    {formatarHorario(evento)}
                                </div>

                                <div>
                                    <MapPin size={18} />
                                    {evento.location ||
                                        "Paróquia Nossa Senhora do Carmo"}
                                </div>

                            </div>

                        </article>
                    ))

                ) : (

                    <div className="event-empty">

                        <CalendarDays size={30} />

                        <h2>
                            {selecionado
                                ? "Nenhum encontro nesta data."
                                : "Selecione uma data."}
                        </h2>

                        <p>
                            Os encontros são divulgados
                            após a confirmação da paróquia.
                        </p>

                    </div>

                )}

            </section>

            <section className="agenda-month-events">

                <span className="section-label">
                    Programação do mês
                </span>

                {!carregando && !erro &&
                    eventos.length === 0 && (
                    <p className="agenda-no-events">
                        Ainda não temos encontros
                        confirmados para este mês.
                    </p>
                )}

                {!carregando && !erro &&
                    eventos.map(evento => (
                    <button
                        type="button"
                        className="month-event"
                        key={evento.id}
                        onClick={() =>
                            setSelecionado(
                                dataEvento(evento)
                            )
                        }
                    >

                        <div className="month-event-date">
                            {dataEvento(evento).slice(-2)}
                        </div>

                        <div className="month-event-info">
                            <strong>
                                {evento.summary}
                            </strong>

                            <span>
                                {formatarHorario(evento)}
                            </span>
                        </div>

                    </button>
                ))}

            </section>

            <Footer />

        </main>
    );
}
