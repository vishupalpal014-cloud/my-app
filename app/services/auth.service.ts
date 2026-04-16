import { api } from "@/app/api/axios";

export const loginUser = async (payload: {
  email: string;
  password: string;
}) => {
  const { data } = await api.post("/login", payload);
  return data;
};