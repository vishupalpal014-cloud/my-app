import { api } from "@/app/api/axios";

export const getRefunds = async () => {
  const { data } = await api.get("/refunds");
  return data;
};