
import { Link } from "react-router-dom";

import {
    CalendarDays,
    Clock,
    MapPin,
    ArrowRight
} from "lucide-react";

import {
    useEventos,
    dataLocal,
    dataEvento,
    formatarData,
    formatarHorario
} from "../services/agendaService";

import "../styles/agenda.css";

export default function ProximoEncontro() {

    const hoje = dataLocal();

    const inicio = `${hoje}T00:00:00-03:00`;

    const fim = `${Number(hoje.slice(0, 4)) + 2}-01-01T00:00:00-03:00`;

    const { eventos, carregando, erro } =
        useEventos(inicio, fim);

    const proximo = eventos.find(evento => {
        if (evento.end?.dateTime) {
            return new Date(evento.end.dateTime)
                .getTime() > Date.now();
        }

        return (evento.end?.date || dataEvento(evento))
            > hoje;
    });

    return (
        <section className="next-event">

            <div className="next-event-label">
                <CalendarDays size={18} />
                Próximo encontro
            </div>

            {carregando ? (
                <>
                    <h2>Carregando...</h2>
                    <p>Consultando nossa programação.</p>
                </>
            ) : erro ? (
                <>
                    <h2>Agenda indisponível.</h2>
                    <p>
                        Não foi possível consultar os
                        encontros neste momento.
                    </p>
                </>
            ) : proximo ? (
                <>
                    <h2>{proximo.summary}</h2>

                    <div className="event-details">

                        <div>
                            <CalendarDays size={17} />
                            {formatarData(
                                dataEvento(proximo)
                            )}
                        </div>

                        <div>
                            <Clock size={17} />
                            {formatarHorario(proximo)}
                        </div>

                        <div>
                            <MapPin size={17} />
                            {proximo.location ||
                                "Paróquia Nossa Senhora do Carmo"}
                        </div>

                    </div>
                </>
            ) : (
                <>
                    <h2>Em breve.</h2>

                    <p>
                        Nossos encontros acontecem
                        mensalmente, aos sábados.
                        A próxima data será divulgada
                        após a confirmação da paróquia.
                    </p>
                </>
            )}

            <Link
                to="/agenda"
                className="next-event-link"
            >
                Consultar calendário
                <ArrowRight size={18} />
            </Link>

        </section>
    );
}
