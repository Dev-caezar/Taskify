import { useAuthStore } from "@/store/authStore";
import axiosClient from "./axiosClient";
import { LoginSchema, RegisterSchema } from "@/validations/auth.schema";

export const authService = {
  async register(payload: RegisterSchema) {
    const res = await axiosClient.post("/users/register", payload);
    return res.data;
  },

  async login(payload: LoginSchema) {
    const res = await axiosClient.post("/auth/login", payload);
    const data = res.data;
    useAuthStore.getState().setUser(data.user);
    useAuthStore.getState().setToken(data.token);
    return data;
  },
  async forgetPassword(payload: { email: string }) {
    const res = await axiosClient.post("/auth/forgotPassword", payload);
    const data = res.data;
  },

  async logout() {
    useAuthStore.getState().logout();
  },

  async loadProfile() {
    const res = await axiosClient.get("/auth/profile");
    const data = res.data;
    useAuthStore.getState().setUser(data);
    return data;
  },
};
