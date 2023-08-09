import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUserStore = create(
  persist(
    (set) => ({
      user: undefined,
      status: "unauthenticated",
      token: undefined,
      setUser: (user) => set({ user }),
      setStatus: (status) => set({ status }),
      setToken: (token) => set({ token }),
    }),
    {
      name: "user",
    }
  )
);

export default useUserStore;
