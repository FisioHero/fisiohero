"use client";

import { useEffect, useMemo, useState } from "react";

export default function AnalysisPage() {
  const [frontImage, setFrontImage] =
    useState<string | null>(null);

  const [backImage, setBackImage] =
    useState<string | null>(null);

  const [notes, setNotes] =
    useState("");

  const [regions, setRegions] =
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
        name: "Gemelos",
        left: "",
        right: "",
      },
      {
        name: "Aductores",
        left: "",
        right: "",
      },
    ]);

  // LOAD
  useEffect(() => {
    const saved =
      localStorage.getItem(
        "thermalAnalysis"
      );

    if (saved) {
      try {
        const data =
          JSON.parse(saved);

        if (data.frontImage)
          setFrontImage(
            data.frontImage
          );

        if (data.backImage)
          setBackImage(
            data.backImage
          );

        if (data.regions)
          setRegions(data.regions);

        if (data.notes)
          setNotes(data.notes);
      } catch (error) {
        console.error(error);
      }
    }
  }, []);

  // SAVE
  useEffect(() => {
    try {
      localStorage.setItem(
        "thermalAnalysis",
        JSON.stringify({
          frontImage,
          backImage,
          regions,
          notes,
        })
      );
    } catch (error) {
      console.error(
        "Storage full",
        error
      );
    }
  }, [
    frontImage,
    backImage,
    regions,
    notes,
  ]);

  // COMPRESSED IMAGE
  const handleImageUpload = (
    file: File,
    type: "front" | "back"
  ) => {
    const reader =
      new FileReader();

    reader.onload = (event) => {
      const img = new Image();

      img.onload = () => {
        const canvas =
          document.createElement(
            "canvas"
          );

        // MUY CHICO
        const maxWidth = 450;

        const scale =
          maxWidth / img.width;

        canvas.width = maxWidth;

        canvas.height =
          img.height * scale;

        const ctx =
          canvas.getContext("2d");

        if (!ctx) return;

        ctx.drawImage(
          img,
          0,
          0,
          canvas.width,
          canvas.height
        );

        // SUPER COMPRIMIDO
        const compressed =
          canvas.toDataURL(
            "image/jpeg",
            0.35
          );

        console.log(
          "Image size KB:",
          Math.round(
            compressed.length /
              1024
          )
        );

        if (type === "front") {
          setFrontImage(
            compressed
          );
        } else {
          setBackImage(
            compressed
          );
        }
      };

      img.src = event.target
        ?.result as string;
    };

    reader.readAsDataURL(file);
  };

  // UPDATE REGION
  const updateRegion = (
    index: number,
    side: "left" | "right",
    value: string
  ) => {
    const updated = [...regions];

    updated[index] = {
      ...updated[index],
      [side]: value,
    };

    setRegions(updated);
  };

  // ANALYSIS
  const analysis = useMemo(() => {
    return regions.map((region) => {
      const left = Number(
        region.left
      );

      const right = Number(
        region.right
      );

      if (
        !region.left ||
        !region.right
      ) {
        return {
          ...region,
          diff: null,
          risk: "Sin datos",
        };
      }

      const diff = Math.abs(
        left - right
      );

      let risk = "Bajo";

      if (diff >= 0.5)
        risk = "Moderado";

      if (diff >= 1)
        risk = "Alto";

      return {
        ...region,
        diff,
        risk,
      };
    });
  }, [regions]);

  // GLOBAL RISK
  const overallRisk =
    useMemo(() => {
      const diffs = analysis
        .filter(
          (r) =>
            r.diff !== null
        )
        .map(
          (r) =>
            r.diff as number
        );

      if (
        diffs.some(
          (d) => d >= 1
        )
      ) {
        return {
          label: "ALTO",
          color: "bg-red-600",
        };
      }

      if (
        diffs.some(
          (d) => d >= 0.5
        )
      ) {
        return {
          label: "MODERADO",
          color:
            "bg-orange-500",
        };
      }

      return {
        label: "NORMAL",
        color: "bg-green-600",
      };
    }, [analysis]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black">
          Análisis térmico
        </h1>

        <p className="text-zinc-500 mt-1">
          Evaluación clínica de
          asimetrías
        </p>
      </div>

      {/* Images */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Front */}
        <label className="bg-white rounded-3xl p-5 shadow-sm cursor-pointer block border border-zinc-100">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file =
                e.target.files?.[0];

              if (file) {
                handleImageUpload(
                  file,
                  "front"
                );
              }
            }}
          />

          <h2 className="font-black text-xl mb-4">
            Vista frontal
          </h2>

          {frontImage ? (
            <img
              src={frontImage}
              alt="Front"
              className="rounded-2xl w-full h-[320px] object-cover"
            />
          ) : (
            <div className="h-[320px] rounded-2xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-zinc-400 font-semibold">
              Subir imagen frontal
            </div>
          )}
        </label>

        {/* Back */}
        <label className="bg-white rounded-3xl p-5 shadow-sm cursor-pointer block border border-zinc-100">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file =
                e.target.files?.[0];

              if (file) {
                handleImageUpload(
                  file,
                  "back"
                );
              }
            }}
          />

          <h2 className="font-black text-xl mb-4">
            Vista posterior
          </h2>

          {backImage ? (
            <img
              src={backImage}
              alt="Back"
              className="rounded-2xl w-full h-[320px] object-cover"
            />
          ) : (
            <div className="h-[320px] rounded-2xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-zinc-400 font-semibold">
              Subir imagen posterior
            </div>
          )}
        </label>
      </div>

      {/* Main */}
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Inputs */}
        <div className="xl:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
          <h2 className="text-2xl font-black mb-6">
            Temperaturas por región
          </h2>

          <div className="space-y-5">
            {regions.map(
              (region, index) => (
                <div
                  key={region.name}
                  className="bg-zinc-50 rounded-2xl p-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <h3 className="font-black text-xl">
                      {region.name}
                    </h3>

                    <div className="grid grid-cols-2 gap-3 w-full lg:w-[320px]">
                      <input
                        type="number"
                        step="0.1"
                        placeholder="Izquierdo °C"
                        value={
                          region.left
                        }
                        onChange={(e) =>
                          updateRegion(
                            index,
                            "left",
                            e.target
                              .value
                          )
                        }
                        className="bg-white rounded-xl p-3 outline-none border border-zinc-200"
                      />

                      <input
                        type="number"
                        step="0.1"
                        placeholder="Derecho °C"
                        value={
                          region.right
                        }
                        onChange={(e) =>
                          updateRegion(
                            index,
                            "right",
                            e.target
                              .value
                          )
                        }
                        className="bg-white rounded-xl p-3 outline-none border border-zinc-200"
                      />
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {/* Risk */}
          <div
            className={`${overallRisk.color} text-white rounded-3xl p-6 shadow-lg`}
          >
            <p className="uppercase tracking-widest text-sm opacity-80">
              Riesgo general
            </p>

            <h2 className="text-5xl font-black mt-3">
              {overallRisk.label}
            </h2>
          </div>

          {/* Analysis */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
            <h2 className="text-2xl font-black mb-6">
              Resultados
            </h2>

            <div className="space-y-4">
              {analysis.map((item) => (
                <div
                  key={item.name}
                  className="bg-zinc-50 rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold">
                        {item.name}
                      </h3>

                      <p className="text-sm text-zinc-500 mt-1">
                        Diferencia térmica
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-black">
                        {item.diff !==
                        null
                          ? `${item.diff.toFixed(
                              1
                            )}°C`
                          : "--"}
                      </p>

                      <p
                        className={`text-sm font-semibold mt-1 ${
                          item.risk ===
                          "Alto"
                            ? "text-red-600"
                            : item.risk ===
                              "Moderado"
                            ? "text-orange-500"
                            : "text-green-600"
                        }`}
                      >
                        {item.risk}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
            <h2 className="text-2xl font-black mb-4">
              Observaciones clínicas
            </h2>

            <textarea
              value={notes}
              onChange={(e) =>
                setNotes(
                  e.target.value
                )
              }
              placeholder="Escribí observaciones del análisis..."
              className="w-full h-40 rounded-2xl border border-zinc-200 p-4 outline-none resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}