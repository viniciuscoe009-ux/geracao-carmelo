
import { useEffect, useState } from "react";

const CALENDAR_ID = import.meta.env.VITE_GOOGLE_CALENDAR_ID;
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

export const FUSO = "America/Sao_Paulo";

export function dataLocal(data = new Date()) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: FUSO,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(data);
}

export function dataEvento(evento) {
    return evento.start.date ||
        dataLocal(new Date(evento.start.dateTime));
}

export function formatarData(data) {
    return new Date(`${data}T12:00:00-03:00`)
        .toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: FUSO
        });
}

export function formatarHorario(evento) {
    if (!evento.start.dateTime) {
        return "Dia inteiro";
    }

    return new Date(evento.start.dateTime)
        .toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: FUSO
        });
}

export async function buscarEventos(
    inicio,
    fim,
    signal
) {
    if (!CALENDAR_ID || !API_KEY) {
        throw new Error("Agenda não configurada.");
    }

    const url = new URL(
        `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events`
    );

    url.search = new URLSearchParams({
        key: API_KEY,
        timeMin: inicio,
        timeMax: fim,
        timeZone: FUSO,
        singleEvents: "true",
        orderBy: "startTime",
        showDeleted: "false",
        maxResults: "250",
        fields: "nextPageToken,items(id,summary,start,end,status,location)"
    }).toString();

    const eventos = [];
    let proximaPagina;

    do {
        if (proximaPagina) {
            url.searchParams.set(
                "pageToken",
                proximaPagina
            );
        }

        const resposta = await fetch(url, { signal });

        if (!resposta.ok) {
            throw new Error(
                `Falha na Google Calendar API (${resposta.status})`
            );
        }

        const dados = await resposta.json();

        eventos.push(
            ...(dados.items || []).filter(
                evento =>
                    evento.status === "confirmed" &&
                    evento.start &&
                    evento.summary
            )
        );

        proximaPagina = dados.nextPageToken;

    } while (proximaPagina);

    return eventos;
}

export function useEventos(inicio, fim) {
    const [eventos, setEventos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        let ativo = true;
        let controller;

        async function carregar() {
            controller?.abort();

            const requisicao = new AbortController();
            controller = requisicao;

            try {
                setCarregando(true);
                setErro(null);

                const dados = await buscarEventos(
                    inicio,
                    fim,
                    requisicao.signal
                );

                if (ativo && !requisicao.signal.aborted) {
                    setEventos(dados);
                }
            } catch (error) {
                if (ativo && error.name !== "AbortError") {
                    setEventos([]);
                    setErro(error.message);
                }
            } finally {
                if (ativo && !requisicao.signal.aborted) {
                    setCarregando(false);
                }
            }
        }

        setEventos([]);
        carregar();

        // Atualiza a agenda a cada cinco minutos.
        const intervalo = setInterval(carregar, 300000);

        return () => {
            ativo = false;
            controller?.abort();
            clearInterval(intervalo);
        };
    }, [inicio, fim]);

    return { eventos, carregando, erro };
}
