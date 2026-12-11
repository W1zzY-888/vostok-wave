"use client";
import { useState } from "react";
import { Locale, pick } from "@/lib/i18n";
export function RouteMap({ locale: l }: { locale: Locale }) {
  const [selected, setSelected] = useState(0);
  const points = [
    {
      name: pick(l, "Владивосток", "Vladivostok", "海参崴"),
      x: 52,
      y: 20,
      coord: "43.1155, 131.8855",
    },
    {
      name: pick(
        l,
        "Маяк Токаревского",
        "Tokarevsky Lighthouse",
        "托卡列夫灯塔",
      ),
      x: 37,
      y: 43,
      coord: "43.0731, 131.8436",
    },
    {
      name: pick(l, "Остров Русский", "Russky Island", "俄罗斯岛"),
      x: 61,
      y: 56,
      coord: "43.0067, 131.8494",
    },
    {
      name: pick(l, "Мыс Тобизина", "Cape Tobizina", "托比津海角"),
      x: 64,
      y: 81,
      coord: "42.9456, 131.9286",
    },
  ];
  return (
    <div className="route-map">
      <div className="map-ocean">
        SEA OF JAPAN
        <br />
        42°–43° N
      </div>
      <svg viewBox="0 0 500 360" aria-hidden="true">
        <path
          d="M190 0 270 0 300 45 260 65 280 90 255 125 220 140 175 115 205 87 180 55Z M240 158 295 145 345 170 330 210 365 250 320 300 290 277 260 235 220 220 210 180Z"
          fill="#416A60"
          stroke="#718a7a"
        />
        <path
          d="M260 72 185 155 305 201 320 292"
          stroke="#FE754C"
          fill="none"
          strokeDasharray="4 6"
        />
      </svg>
      {points.map((p, i) => (
        <button
          key={p.name}
          style={{ left: p.x + "%", top: p.y + "%" }}
          className={"map-pin " + (selected === i ? "selected" : "")}
          onClick={() => setSelected(i)}
          aria-label={p.name}
        >
          {String(i + 1).padStart(2, "0")}
        </button>
      ))}
      <div className="map-caption">
        <strong>{points[selected].name}</strong>
        <span>{points[selected].coord}</span>
        <small>
          {pick(
            l,
            "Схема маршрута · не для навигации",
            "Route illustration · not for navigation",
            "路线示意图 · 不用于导航",
          )}
        </small>
      </div>
    </div>
  );
}
