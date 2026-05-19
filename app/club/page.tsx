"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Athlete = {
  id: number;
  name: string;
  wellness: string;
  readiness: string;
  risk: string;
};

export default function ClubPage() {
  const [athletes, setAthletes] =
    useState<Athlete[]>([]);

  const wellnessForm =
    "https://docs.google.com/forms/d/1Ti4wF_PlCMXDeLhXKhvK5mhsDv9yzwiqJUvajr1sXQM/viewform";

  useEffect(() => {
    async function fetchAthletes() {
      try {
        const response = await fetch(
          "https://docs.google.com/spreadsheets/d/e/2PACX-1vSElnmkr8F-sBddFqwyWJXKLLM7LnVS02-mtxrDVVI2mAggkZBXa4qDXT1Etcw6jAcDGq2kARor10q1/pub?gid=1426814061&single=true&output=csv"
        );

        const csvText =
          await response.text();

        const rows =
          csvText.split("\n");

        const athletesData = rows
          .slice(1)
          .map((row, index) => {
            const columns = row.match(
              /(".*?"|[^",]+)(?=\s*,|\s*$)/g
            );

            if (!columns)
              return null;

            const player =
              columns[0]
                ?.replace(/"/g, "")
                ?.trim() || "";

            const wellnessRaw =
              columns[1]
                ?.replace(/"/g, "")
                ?.trim() || "";

            if (!player)
              return null;

            const wellness =
              parseFloat(
                wellnessRaw.replace(
                  ",",
                  "."
                )
              );

            let risk =
              "Sin datos";

            if (!isNaN(wellness)) {
              if (wellness >= 4.5) {
                risk =
                  "Bajo riesgo";
              } else if (
                wellness >= 3
              ) {
                risk =
                  "Riesgo medio";
              } else {
                risk =
                  "Riesgo alto";
              }
            }

            return {
              id: index + 1,
              name: player,
              wellness:
                wellnessRaw || "-",
              readiness:
                !isNaN(wellness)
                  ? `${Math.round(
                      wellness * 20
                    )}%`
                  : "-",
              risk,
            };
          })
          .filter(
            Boolean
          ) as Athlete[];

        setAthletes(
          athletesData
        );
      } catch (error) {
        console.error(error);
      }
    }

    fetchAthletes();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black">
          Club
        </h1>

        <p className="text-zinc-500 mt-1">
          Gestión del plantel y
          wellness
        </p>
      </div>

      {/* Players */}
      <div className="grid lg:grid-cols-2 gap-6">
        {athletes.map(
          (athlete) => (
            <div
              key={athlete.id}
              className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100"
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-black">
                    {athlete.name}
                  </h2>

                  <p className="text-zinc-500 mt-1">
                    Wellness integrado
                  </p>
                </div>

                <div
                  className={`px-4 py-2 rounded-full text-sm font-bold ${
                    athlete.risk ===
                    "Riesgo alto"
                      ? "bg-red-100 text-red-600"
                      : athlete.risk ===
                        "Riesgo medio"
                      ? "bg-orange-100 text-orange-600"
                      : athlete.risk ===
                        "Bajo riesgo"
                      ? "bg-green-100 text-green-600"
                      : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  {athlete.risk}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-zinc-50 rounded-2xl p-4">
                  <p className="text-zinc-500 text-sm">
                    Wellness
                  </p>

                  <h3 className="text-3xl font-black mt-2">
                    {athlete.wellness}
                  </h3>
                </div>

                <div className="bg-zinc-50 rounded-2xl p-4">
                  <p className="text-zinc-500 text-sm">
                    Readiness
                  </p>

                  <h3 className="text-3xl font-black mt-2">
                    {athlete.readiness}
                  </h3>
                </div>
              </div>

              {/* Alert */}
              <div
                className={`mt-5 rounded-2xl p-4 font-semibold ${
                  athlete.risk ===
                  "Riesgo alto"
                    ? "bg-red-50 text-red-700"
                    : athlete.risk ===
                      "Riesgo medio"
                    ? "bg-orange-50 text-orange-700"
                    : athlete.risk ===
                      "Bajo riesgo"
                    ? "bg-green-50 text-green-700"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {athlete.risk ===
                "Riesgo alto"
                  ? "⚠️ Fatiga elevada o mala recuperación."
                  : athlete.risk ===
                    "Riesgo medio"
                  ? "🟠 Monitorear carga y recuperación."
                  : athlete.risk ===
                    "Bajo riesgo"
                  ? "✅ Estado óptimo para entrenar."
                  : "Sin información suficiente."}
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <Link
                  href={`/athletes/${athlete.id}?name=${encodeURIComponent(
                    athlete.name
                  )}`}
                  className="bg-black text-white rounded-2xl p-4 text-center font-bold"
                >
                  Ver perfil
                </Link>

                <a
                  href={wellnessForm}
                  target="_blank"
                  className="bg-[#E1261C] text-white rounded-2xl p-4 text-center font-bold"
                >
                  Wellness
                </a>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}