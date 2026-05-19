"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

type Athlete = {
  id: number;
  name: string;
  wellness: string;
  readiness: string;
  risk: string;
  manual?: boolean;
};

export default function DashboardPage() {
  const [athletes, setAthletes] =
    useState<Athlete[]>([]);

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

        const sheetAthletes = rows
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

            const wellnessNumber =
              parseFloat(
                wellnessRaw.replace(
                  ",",
                  "."
                )
              );

            let risk =
              "Sin datos";

            if (
              !isNaN(
                wellnessNumber
              )
            ) {
              if (
                wellnessNumber >=
                4.5
              ) {
                risk =
                  "Bajo riesgo";
              } else if (
                wellnessNumber >=
                3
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
                !isNaN(
                  wellnessNumber
                )
                  ? Math.round(
                      wellnessNumber *
                        20
                    ) + "%"
                  : "-",
              risk,
              manual: false,
            };
          })
          .filter(Boolean) as Athlete[];

        // SOLO CLUB
        const clubAthletes =
          sheetAthletes.filter(
            (a) => !a.manual
          );

        setAthletes(
          clubAthletes
        );
      } catch (error) {
        console.error(error);
      }
    }

    fetchAthletes();
  }, []);

  // KPIs
  const totalPlayers =
    athletes.length;

  const highRisk =
    athletes.filter(
      (a) =>
        a.risk ===
        "Riesgo alto"
    ).length;

  const mediumRisk =
    athletes.filter(
      (a) =>
        a.risk ===
        "Riesgo medio"
    ).length;

  const lowRisk =
    athletes.filter(
      (a) =>
        a.risk ===
        "Bajo riesgo"
    ).length;

  const averageWellness =
    useMemo(() => {
      const values = athletes
        .map((a) =>
          Number(
            a.wellness.replace(
              ",",
              "."
            )
          )
        )
        .filter(
          (v) =>
            !isNaN(v)
        );

      if (!values.length)
        return "-";

      const avg =
        values.reduce(
          (a, b) => a + b,
          0
        ) / values.length;

      return avg.toFixed(1);
    }, [athletes]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black">
          Dashboard
        </h1>

        <p className="text-zinc-500 mt-1">
          Monitoreo general del
          plantel
        </p>
      </div>

      {/* KPI GRID */}
      <div className="grid lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <p className="text-zinc-500 text-sm">
            Jugadores
          </p>

          <h2 className="text-5xl font-black mt-2">
            {totalPlayers}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <p className="text-zinc-500 text-sm">
            Wellness promedio
          </p>

          <h2 className="text-5xl font-black mt-2">
            {averageWellness}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <p className="text-zinc-500 text-sm">
            Riesgo alto
          </p>

          <h2 className="text-5xl font-black mt-2 text-red-600">
            {highRisk}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <p className="text-zinc-500 text-sm">
            Riesgo medio
          </p>

          <h2 className="text-5xl font-black mt-2 text-orange-500">
            {mediumRisk}
          </h2>
        </div>
      </div>

      {/* Players */}
      <div className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black">
              Estado del plantel
            </h2>

            <p className="text-zinc-500 text-sm mt-1">
              Wellness diario del
              club
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {athletes.map(
            (athlete) => (
              <div
                key={athlete.id}
                className="bg-zinc-50 rounded-2xl p-4 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-black text-lg">
                    {athlete.name}
                  </h3>

                  <p className="text-zinc-500 text-sm mt-1">
                    Readiness:{" "}
                    {
                      athlete.readiness
                    }
                  </p>
                </div>

                <div
                  className={
                    athlete.risk ===
                    "Riesgo alto"
                      ? "px-4 py-2 rounded-full text-sm font-bold bg-red-100 text-red-600"
                      : athlete.risk ===
                        "Riesgo medio"
                      ? "px-4 py-2 rounded-full text-sm font-bold bg-orange-100 text-orange-600"
                      : athlete.risk ===
                        "Bajo riesgo"
                      ? "px-4 py-2 rounded-full text-sm font-bold bg-green-100 text-green-600"
                      : "px-4 py-2 rounded-full text-sm font-bold bg-zinc-200 text-zinc-600"
                  }
                >
                  {athlete.risk}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}