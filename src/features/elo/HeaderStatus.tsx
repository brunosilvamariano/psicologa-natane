"use client";
import { useEffect, useState, type ComponentType } from "react";
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSun, Moon, Snowflake, Sun } from "lucide-react";

/* Faixa abaixo do header: hora real de Joinville, agenda e tempo agora.
   O tempo vem do Open-Meteo (gratuito, sem chave). Se falhar, a área some sem quebrar nada. */
const bookingUrl = `https://wa.me/5547991597258?text=${encodeURIComponent("Olá! Gostaria de agendar a próxima sessão.")}`;
const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=-26.3045&longitude=-48.8487&current=temperature_2m,weather_code,is_day&timezone=America%2FSao_Paulo";
const clockFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });

type Weather = { temp: number; label: string; Icon: ComponentType<{ size?: number; strokeWidth?: number }> };

function describe(code: number, day: boolean): Pick<Weather, "label" | "Icon"> {
 if (code === 0) return { label: "Céu limpo", Icon: day ? Sun : Moon };
 if (code <= 2) return { label: "Poucas nuvens", Icon: day ? CloudSun : Cloud };
 if (code === 3) return { label: "Nublado", Icon: Cloud };
 if (code === 45 || code === 48) return { label: "Neblina", Icon: CloudFog };
 if (code >= 51 && code <= 57) return { label: "Garoa", Icon: CloudDrizzle };
 if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Chuva", Icon: CloudRain };
 if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Neve", Icon: Snowflake };
 if (code >= 95) return { label: "Tempestade", Icon: CloudLightning };
 return { label: "Tempo instável", Icon: Cloud };
}

export default function HeaderStatus() {
 const [time, setTime] = useState<string | null>(null);
 const [weather, setWeather] = useState<Weather | null>(null);

 // Relógio: atualiza na virada de cada minuto.
 useEffect(() => {
  let timer = 0;
  const tick = () => { setTime(clockFormat.format(new Date())); timer = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50); };
  tick();
  return () => window.clearTimeout(timer);
 }, []);

 // Tempo: busca agora e a cada 15 minutos.
 useEffect(() => {
  let alive = true;
  const load = async () => {
   try {
    const response = await fetch(weatherUrl);
    if (!response.ok) return;
    const data = await response.json() as { current?: { temperature_2m: number; weather_code: number; is_day: number } };
    if (!alive || !data.current) return;
    setWeather({ temp: Math.round(data.current.temperature_2m), ...describe(data.current.weather_code, data.current.is_day === 1) });
   } catch { /* sem conexão: a área do tempo fica oculta */ }
  };
  load();
  const timer = window.setInterval(load, 15 * 60 * 1000);
  return () => { alive = false; window.clearInterval(timer); };
 }, []);

 return <div className="header-status">
  <span className="header-status-clock"><span>Joinville</span><i aria-hidden="true">|</i><time suppressHydrationWarning>{time ?? "--:--"}</time><small>UTC-3</small></span>
  <span className="header-status-agenda"><span className="header-status-dot" aria-hidden="true"/><span className="header-status-open">Agenda disponível</span><i aria-hidden="true">·</i><a href={bookingUrl}>Agendar próxima sessão</a></span>
  <span className="header-status-weather" aria-live="off">
   {weather && <span aria-label={`Tempo agora em Joinville: ${weather.temp} graus, ${weather.label.toLowerCase()}`}><weather.Icon size={15} strokeWidth={1.7}/><b>{weather.temp}°</b><span className="header-status-label">{weather.label}</span></span>}
  </span>
 </div>;
}
