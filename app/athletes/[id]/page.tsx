"use client";

import {
  use,
  useEffect,
  useMemo,
  useState,
} from "react";

type Test = {
  name: string;
  left: string;
  right: string;
};

type Region = {
  name: string;
  left: string;
  right: string;
};

export default function AthleteProfile({
  params,
  searchParams,
}: {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    name?: string;
  }>;
}) {
  const { id } = use(params);

  const { name } =
    use(searchParams);

  const athleteId = id;

  const athleteName =
    name || `Atleta ${id}`;

  // PERFORMANCE

  const [tests, setTests] =
    useState<Test[]>([
      {
        name: "Isquios",
        left: "",
        right: "",
      },
      {
        name: "Cuádriceps",
        left: "",
        right: "",
      },
      {
        name: "Glúteos",
        left: "",
        right: "",
      },
    ]);

  // FUNCTIONAL

  const [functional, setFunctional] =
    useState({
      hipIRLeft: "",
      hipIRRight: "",

      hipERLeft: "",
      hipERRight: "",

      ankleLeft: "",
      ankleRight: "",

      thomas: "",

      akeLeft: "",
      akeRight: "",

      overhead: "",
    });

  // THERMAL

  const [frontImage, setFrontImage] =
    useState<string | null>(null);

  const [backImage, setBackImage] =
    useState<string | null>(null);

  const [notes, setNotes] =
    useState("");

  const [regions, setRegions] =
    useState<Region[]>([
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

  // LOAD DATA

  useEffect(() => {
    const savedPerformance =
      localStorage.getItem(
        `performance-${athleteId}`
      );

    if (savedPerformance) {
      setTests(
        JSON.parse(
          savedPerformance
        )
      );
    }

    const savedThermal =
      localStorage.getItem(
        `thermal-${athleteId}`
      );

    if (savedThermal) {
      const data = JSON.parse(
        savedThermal
      );

      if (data.regions)
        setRegions(
          data.regions
        );

      if (data.frontImage)
        setFrontImage(
          data.frontImage
        );

      if (data.backImage)
        setBackImage(
          data.backImage
        );

      if (data.notes)
        setNotes(data.notes);

      if (data.functional)
        setFunctional(
          data.functional
        );
    }
  }, [athleteId]);

  // SAVE THERMAL + FUNCTIONAL

  useEffect(() => {
    localStorage.setItem(
      `thermal-${athleteId}`,
      JSON.stringify({
        regions,
        frontImage,
        backImage,
        notes,
        functional,
      })
    );
  }, [
    regions,
    frontImage,
    backImage,
    notes,
    functional,
    athleteId,
  ]);

  // PERFORMANCE UPDATE

  const updateTest = (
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

    localStorage.setItem(
      `performance-${athleteId}`,
      JSON.stringify(updated)
    );
  };

  // THERMAL UPDATE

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

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-4xl font-black">
          {athleteName}
        </h1>

        <p className="text-zinc-500 mt-1">
          Perfil integral del atleta
        </p>
      </div>

      {/* DINAMOMETRÍA */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
        <h2 className="text-2xl font-black mb-6">
          Dinamometría
        </h2>

        <div className="space-y-5">
          {tests.map(
            (test, index) => {
              const left =
                Number(test.left);

              const right =
                Number(test.right);

              let lsi = "--";

              if (
                left > 0 &&
                right > 0
              ) {
                lsi =
                  (
                    (Math.min(
                      left,
                      right
                    ) /
                      Math.max(
                        left,
                        right
                      )) *
                    100
                  ).toFixed(0) +
                  "%";
              }

              return (
                <div
                  key={test.name}
                  className="bg-zinc-50 rounded-2xl p-5"
                >
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="number"
                      placeholder="Izquierdo"
                      value={test.left}
                      onChange={(e) =>
                        updateTest(
                          index,
                          "left",
                          e.target
                            .value
                        )
                      }
                      className="bg-white rounded-xl p-3 border border-zinc-200"
                    />

                    <input
                      type="number"
                      placeholder="Derecho"
                      value={test.right}
                      onChange={(e) =>
                        updateTest(
                          index,
                          "right",
                          e.target
                            .value
                        )
                      }
                      className="bg-white rounded-xl p-3 border border-zinc-200"
                    />

                    <div className="bg-black text-white rounded-xl flex items-center justify-center font-black">
                      {lsi}
                    </div>
                  </div>

                  <h3 className="font-bold mt-3">
                    {test.name}
                  </h3>
                </div>
              );
            }
          )}
        </div>
      </div>

      {/* FUNCIONAL */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
        <h2 className="text-2xl font-black mb-6">
          Evaluación funcional
        </h2>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* ROM Cadera */}
          <div className="bg-zinc-50 rounded-2xl p-5 space-y-4">
            <h3 className="font-black text-lg">
              ROM Cadera
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="IR Izq"
                value={
                  functional.hipIRLeft
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    hipIRLeft:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />

              <input
                type="number"
                placeholder="IR Der"
                value={
                  functional.hipIRRight
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    hipIRRight:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />

              <input
                type="number"
                placeholder="ER Izq"
                value={
                  functional.hipERLeft
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    hipERLeft:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />

              <input
                type="number"
                placeholder="ER Der"
                value={
                  functional.hipERRight
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    hipERRight:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />
            </div>
          </div>

          {/* ROM Tobillo */}
          <div className="bg-zinc-50 rounded-2xl p-5 space-y-4">
            <h3 className="font-black text-lg">
              ROM Tobillo
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Izquierdo"
                value={
                  functional.ankleLeft
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    ankleLeft:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />

              <input
                type="number"
                placeholder="Derecho"
                value={
                  functional.ankleRight
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    ankleRight:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />
            </div>
          </div>

          {/* THOMAS */}
          <div className="bg-zinc-50 rounded-2xl p-5">
            <h3 className="font-black text-lg mb-4">
              Thomas Test
            </h3>

            <textarea
              placeholder="Resultado..."
              value={
                functional.thomas
              }
              onChange={(e) =>
                setFunctional({
                  ...functional,
                  thomas:
                    e.target.value,
                })
              }
              className="w-full h-24 rounded-xl border border-zinc-200 p-3 resize-none"
            />
          </div>

          {/* AKE */}
          <div className="bg-zinc-50 rounded-2xl p-5 space-y-4">
            <h3 className="font-black text-lg">
              AKE Test
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Izquierdo"
                value={
                  functional.akeLeft
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    akeLeft:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />

              <input
                type="number"
                placeholder="Derecho"
                value={
                  functional.akeRight
                }
                onChange={(e) =>
                  setFunctional({
                    ...functional,
                    akeRight:
                      e.target.value,
                  })
                }
                className="bg-white rounded-xl p-3 border border-zinc-200"
              />
            </div>
          </div>
        </div>

        {/* OVERHEAD */}
        <div className="mt-6 bg-zinc-50 rounded-2xl p-5">
          <h3 className="font-black text-lg mb-4">
            Overhead Squat
          </h3>

          <textarea
            placeholder="Observaciones..."
            value={
              functional.overhead
            }
            onChange={(e) =>
              setFunctional({
                ...functional,
                overhead:
                  e.target.value,
              })
            }
            className="w-full h-32 rounded-xl border border-zinc-200 p-4 resize-none"
          />
        </div>
      </div>

      {/* TERMOGRAFÍA */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-zinc-100">
        <h2 className="text-2xl font-black mb-6">
          Termografía
        </h2>

        {/* Uploads */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file =
                  e.target.files?.[0];

                if (file) {
                  const reader =
                    new FileReader();

                  reader.onload =
                    () => {
                      setFrontImage(
                        reader.result as string
                      );
                    };

                  reader.readAsDataURL(
                    file
                  );
                }
              }}
            />

            {frontImage ? (
              <img
                src={frontImage}
                className="rounded-2xl h-[320px] w-full object-cover"
              />
            ) : (
              <div className="h-[320px] rounded-2xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-zinc-400">
                Subir frontal
              </div>
            )}
          </label>

          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file =
                  e.target.files?.[0];

                if (file) {
                  const reader =
                    new FileReader();

                  reader.onload =
                    () => {
                      setBackImage(
                        reader.result as string
                      );
                    };

                  reader.readAsDataURL(
                    file
                  );
                }
              }}
            />

            {backImage ? (
              <img
                src={backImage}
                className="rounded-2xl h-[320px] w-full object-cover"
              />
            ) : (
              <div className="h-[320px] rounded-2xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-zinc-400">
                Subir posterior
              </div>
            )}
          </label>
        </div>

        {/* Regiones */}
        <div className="space-y-4">
          {analysis.map(
            (region, index) => (
              <div
                key={region.name}
                className="bg-zinc-50 rounded-2xl p-5"
              >
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="number"
                    step="0.1"
                    placeholder="Izquierdo"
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
                    className="bg-white rounded-xl p-3 border border-zinc-200"
                  />

                  <input
                    type="number"
                    step="0.1"
                    placeholder="Derecho"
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
                    className="bg-white rounded-xl p-3 border border-zinc-200"
                  />

                  <div className="bg-black text-white rounded-xl flex items-center justify-center font-black">
                    {region.diff !==
                    null
                      ? `${region.diff.toFixed(
                          1
                        )}°`
                      : "--"}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <h3 className="font-bold">
                    {region.name}
                  </h3>

                  <span
                    className={
                      region.risk ===
                      "Alto"
                        ? "text-red-600 font-bold"
                        : region.risk ===
                          "Moderado"
                        ? "text-orange-500 font-bold"
                        : "text-green-600 font-bold"
                    }
                  >
                    {region.risk}
                  </span>
                </div>
              </div>
            )
          )}
        </div>

        {/* Notes */}
        <textarea
          value={notes}
          onChange={(e) =>
            setNotes(
              e.target.value
            )
          }
          placeholder="Observaciones clínicas..."
          className="w-full mt-6 h-40 rounded-2xl border border-zinc-200 p-4 resize-none outline-none"
        />
      </div>
    </div>
  );
}