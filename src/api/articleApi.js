import axiosInstance from "./axiosInstance";

export const getAllArticles = (params) =>
  axiosInstance.get("/articles", { params });
export const getArticleById = (id) => axiosInstance.get(`/articles/${id}`);
export const getMyArticles = () => axiosInstance.get("/articles/user/my");
export const createArticle = (data) => axiosInstance.post("/articles", data);
export const updateArticle = (id, data) =>
  axiosInstance.put(`/articles/${id}`, data);
export const deleteArticle = (id) => axiosInstance.delete(`/articles/${id}`);
