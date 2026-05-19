"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Athlete = {
  id: number;
  name: string;
  wellness: string;
  readiness: string;
  risk: string;
  manual?: boolean;
};

export default function ClinicPage() {
  const [athletes, setAthletes] =
    useState<Athlete[]>([]);

  const [newAthlete, setNewAthlete] =
    useState("");

  useEffect(() => {
    // CARGAR PACIENTES MANUALES
    const savedAthletes =
      localStorage.getItem(
        "manualAthletes"
      );

    const manualAthletes =
      savedAthletes
        ? JSON.parse(
            savedAthletes
          ).map((a: Athlete) => ({
            ...a,
            manual: true,
          }))
        : [];

    setAthletes(
      manualAthletes
    );
  }, []);

  // AGREGAR PACIENTE
  const addAthlete = () => {
    if (!newAthlete.trim())
      return;

    const athlete: Athlete = {
      id: Date.now(),
      name: newAthlete,
      wellness: "-",
      readiness: "-",
      risk: "Consultorio",
      manual: true,
    };

    const updatedAthletes = [
      ...athletes,
      athlete,
    ];

    setAthletes(
      updatedAthletes
    );

    localStorage.setItem(
      "manualAthletes",
      JSON.stringify(
        updatedAthletes
      )
    );

    setNewAthlete("");
  };

  // ELIMINAR
  const deleteAthlete = (
    id: number
  ) => {
    const updatedAthletes =
      athletes.filter(
        (a) => a.id !== id
      );

    setAthletes(
      updatedAthletes
    );

    localStorage.setItem(
      "manualAthletes",
      JSON.stringify(
        updatedAthletes
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black">
          Consultorio
        </h1>

        <p className="text-zinc-500 mt-1">
          Pacientes clínicos y
          seguimiento individual
        </p>
      </div>

      {/* Agregar */}
      <div className="bg-white rounded-3xl p-4 shadow-sm border border-zinc-100 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Nombre del paciente"
          value={newAthlete}
          onChange={(e) =>
            setNewAthlete(
              e.target.value
            )
          }
          className="flex-1 rounded-2xl border border-zinc-200 p-4 outline-none"
        />

        <button
          onClick={addAthlete}
          className="bg-[#E1261C] text-white px-6 py-4 rounded-2xl font-bold"
        >
          Agregar paciente
        </button>
      </div>

      {/* Lista */}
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
                    Paciente de
                    consultorio
                  </p>
                </div>

                <button
                  onClick={() =>
                    deleteAthlete(
                      athlete.id
                    )
                  }
                  className="w-10 h-10 rounded-xl bg-red-500 text-white text-xl font-bold"
                >
                  ×
                </button>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-zinc-50 rounded-2xl p-4">
                  <p className="text-zinc-500 text-sm">
                    Perfil
                  </p>

                  <h3 className="text-xl font-black mt-2">
                    Clínico
                  </h3>
                </div>

                <div className="bg-zinc-50 rounded-2xl p-4">
                  <p className="text-zinc-500 text-sm">
                    Seguimiento
                  </p>

                  <h3 className="text-xl font-black mt-2">
                    Individual
                  </h3>
                </div>
              </div>

              {/* Alert */}
              <div className="mt-5 rounded-2xl p-4 font-semibold bg-blue-50 text-blue-700">
                🩺 Perfil habilitado
                para térmico,
                dinamometría y
                evolución clínica.
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <Link
                  href={`/athletes/${athlete.id}`}
                  className="bg-black text-white rounded-2xl p-4 text-center font-bold"
                >
                  Perfil
                </Link>

                <Link
                  href="/analysis"
                  className="bg-[#E1261C] text-white rounded-2xl p-4 text-center font-bold"
                >
                  Análisis térmico
                </Link>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}