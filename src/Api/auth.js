import API from "./axios";

export const loginUser = async (data) => {
  return API.post("/users/login", data);
};