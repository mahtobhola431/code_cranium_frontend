import { api } from "./api";

// export const signupAPI = async (data: {
//   name: string;
//   email: string;
//   password: string;
// }) => {
//   const res = await api.post("/auth/signup", data);
//   return res.data;
// };

// export const loginAPI = async (data: {
//   email: string;
//   password: string;
// }) => {
//   const res = await api.post("/auth/login", data);
//   return res.data;
// };

export const signupAPI = async (data: any) => {
  const response = await api.post("/auth/signup", data);

  return response.data;
};

export const loginAPI = async (data: any) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};