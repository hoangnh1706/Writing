export const defaultGemini = "gemini-4-hydrogen";
export const defaultGrader = "gemini-helium";
export const modelPreset = "enw-free-v3";
export const recentModels = [
  "gemini-3.8-flash",
  "gemini-4-neon",
  "gemini-helium",
  "gemini-4-hydrogen",
  "gemini-4-carbon",
];
export const geminiModels = [
  ...recentModels,
  "gemini-3.6-flash",
  "gemini-3.7-flash",
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-2.5-pro",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-3.1-pro-preview",
  "gemini-3-flash-preview",
  "gemini-3.1-flash-lite-preview",
];
export function modelName(id) {
  return id
    .split("-")
    .map((x) => x[0].toUpperCase() + x.slice(1))
    .join(" ");
}
export function windowsConfig(saved) {
  const allowed = (id, fallback) =>
    saved?.preset === modelPreset && geminiModels.includes(id) ? id : fallback;
  return {
    local: true,
    provider: "Gemini",
    model: allowed(saved?.model, defaultGemini),
    gradeModel: allowed(saved?.gradeModel, defaultGrader),
  };
}

export const freeModels = [defaultGemini, defaultGrader, "gemini-3.8-flash"];
export function modelOrder(config, grading) {
  const first = grading ? config.gradeModel || config.model : config.model;
  if (config.provider !== "Gemini" || !freeModels.includes(first))
    return [first];
  return [first, ...freeModels.filter((id) => id !== first)];
}
