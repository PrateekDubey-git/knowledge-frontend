import axiosInstance from "./axiosInstance";

export const improveContent = (data) => axiosInstance.post("/ai/improve", data);
export const generateSummary = (data) =>
  axiosInstance.post("/ai/summary", data);
export const suggestTags = (data) => axiosInstance.post("/ai/tags", data);
