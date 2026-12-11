
import {
    ChevronLeft,
    ChevronRight,
    CalendarDays
} from "lucide-react";

import { dataEvento } from "../services/agendaService";

const MESES = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
];

const DIAS = [
    "Dom", "Seg", "Ter", "Qua",
    "Qui", "Sex", "Sáb"
];

export default function Calendario({
    mes,
    ano,
    eventos,
    selecionado,
    hoje,
    onSelecionar,
    onMudarMes
}) {
    const primeiroDia =
        new Date(ano, mes, 1).getDay();

    const quantidadeDias =
        new Date(ano, mes + 1, 0).getDate();

    const datasComEventos = new Set(
        eventos.map(dataEvento)
    );

    function gerarData(dia) {
        return `${ano}-${String(mes + 1)
            .padStart(2, "0")}-${String(dia)
            .padStart(2, "0")}`;
    }

    return (
        <section
            className="calendar"
            aria-label="Calendário de encontros"
        >

            <div className="calendar-top">

                <div className="calendar-title">
                    <CalendarDays size={20} />

                    <h2>
                        {MESES[mes]} {ano}
                    </h2>
                </div>

                <div className="calendar-controls">

                    <button
                        type="button"
                        onClick={() => onMudarMes(-1)}
                        aria-label="Mês anterior"
                    >
                        <ChevronLeft size={22} />
                    </button>

                    <button
                        type="button"
                        onClick={() => onMudarMes(1)}
                        aria-label="Próximo mês"
                    >
                        <ChevronRight size={22} />
                    </button>

                </div>

            </div>

            <div className="calendar-grid">

                {DIAS.map(dia => (
                    <span
                        key={dia}
                        className="calendar-weekday"
                    >
                        {dia}
                    </span>
                ))}

                {Array.from({
                    length: primeiroDia
                }, (_, index) => (
                    <span
                        key={`empty-${index}`}
                        aria-hidden="true"
                    />
                ))}

                {Array.from({
                    length: quantidadeDias
                }, (_, index) => {

                    const dia = index + 1;
                    const data = gerarData(dia);

                    const temEvento =
                        datasComEventos.has(data);

                    const classes = [
                        "calendar-day",
                        data === hoje ? "today" : "",
                        data === selecionado
                            ? "selected" : "",
                        temEvento ? "has-event" : ""
                    ].filter(Boolean).join(" ");

                    return (
                        <button
                            key={data}
                            type="button"
                            className={classes}
                            aria-pressed={
                                data === selecionado
                            }
                            aria-current={
                                data === hoje
                                    ? "date"
                                    : undefined
                            }
                            aria-label={
                                `${dia} de ${MESES[mes]}` +
                                (temEvento
                                    ? ", encontro confirmado"
                                    : "")
                            }
                            onClick={() =>
                                onSelecionar(data)
                            }
                        >
                            {dia}
                        </button>
                    );
                })}

            </div>

            <div className="calendar-legend">

                <div>
                    <span className="legend-event" />
                    Encontro confirmado
                </div>

                <div>
                    <span className="legend-today" />
                    Hoje
                </div>

            </div>

        </section>
    );
}
