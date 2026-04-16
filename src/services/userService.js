import api from "./api";

export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const getProfile = async (id) => {
  const response = await api.get(`/profile/${id}`);
  return response.data;
};