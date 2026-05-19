"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

export default function PerformancePage() {
  const [tests, setTests] =
    useState([
      {
        name: "Cuádriceps",
        left: "",
        right: "",
      },
      {
        name: "Isquios",
        left: "",
        right: "",
      },
      {
        name: "Glúteos",
        left: "",
        right: "",
      },
    ]);

  // LOAD
  useEffect(() => {
    const saved =
      localStorage.getItem(
        "performanceData"
      );

    if (saved) {
      setTests(
        JSON.parse(saved)
      );
    }
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem(
      "performanceData",
      JSON.stringify(tests)
    );
  }, [tests]);

  // UPDATE
  const updateValue = (
    index: number,
    side: "left" | "right",
    value: string
  ) => {
    const updated = [...tests];

    updated[index] = {
      ...updated[index],
      [side]: value,
    };

    setTests(updated);
  };

  // ANALYSIS
  const analysis = useMemo(() => {
    return tests.map((test) => {
      const left = Number(
        test.left
      );

      const right = Number(
        test.right
      );

      if (
        !test.left ||
        !test.right
      ) {
        return {
          ...test,
          lsi: null,
          status: "Sin datos",
        };
      }

      const smaller =
        Math.min(
          left,
          right
        );

      const bigger =
        Math.max(
          left,
          right
        );

      const lsi =
        (smaller / bigger) *
        100;

      let status =
        "Excelente";

      if (lsi < 95)
        status = "Atención";

      if (lsi < 90)
        status = "Riesgo";

      return {
        ...test,
        lsi,
        status,
      };
    });
  }, [tests]);

  // GLOBAL SCORE
  const globalLSI =
    useMemo(() => {
      const valid =
        analysis.filter(
          (a) =>
            a.lsi !== null
        );

      if (!valid.length)
        return null;

      const avg =
        valid.reduce(
          (acc, curr) =>
            acc +
            (curr.lsi || 0),
          0
        ) / valid.length;

      return avg;
    }, [analysis]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black">
          Performance
        </h1>

        <p className="text-zinc-500 mt-1">
          Dinamometría y
          simetría muscular
        </p>
      </div>

      {/* Global */}
      <div className="bg-black text-white rounded-3xl p-6">
        <p className="uppercase text-sm tracking-widest opacity-70">
          Simetría global
        </p>

        <h2 className="text-6xl font-black mt-2">
          {globalLSI
            ? `${globalLSI.toFixed(
                0
              )}%`
            : "--"}
        </h2>
      </div>

      {/* Cards */}
      <div className="grid lg:grid-cols-3 gap-6">
        {analysis.map((item, index) => (
          <div
            key={item.name}
            className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm"
          >
            <h2 className="text-2xl font-black mb-6">
              {item.name}
            </h2>

            <div className="space-y-4">
              <input
                type="number"
                placeholder="Izquierdo"
                value={item.left}
                onChange={(e) =>
                  updateValue(
                    index,
                    "left",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-zinc-200 p-4 outline-none"
              />

              <input
                type="number"
                placeholder="Derecho"
                value={item.right}
                onChange={(e) =>
                  updateValue(
                    index,
                    "right",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-zinc-200 p-4 outline-none"
              />
            </div>

            <div className="mt-8">
              <p className="text-zinc-500 text-sm">
                LSI
              </p>

              <h3 className="text-5xl font-black mt-1">
                {item.lsi
                  ? `${item.lsi.toFixed(
                      0
                    )}%`
                  : "--"}
              </h3>

              <div
                className={`mt-4 inline-flex px-4 py-2 rounded-full text-sm font-bold ${
                  item.status ===
                  "Excelente"
                    ? "bg-green-100 text-green-700"
                    : item.status ===
                      "Atención"
                    ? "bg-orange-100 text-orange-700"
                    : item.status ===
                      "Riesgo"
                    ? "bg-red-100 text-red-700"
                    : "bg-zinc-100 text-zinc-500"
                }`}
              >
                {item.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}