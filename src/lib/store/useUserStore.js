import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUserStore = create(
  persist(
    (set) => ({
      user: undefined,
      status: "unauthenticated",
      token: undefined,
      signupData: undefined,
      setUser: (user) => set({ user }),
      setStatus: (status) => set({ status }),
      setToken: (token) => set({ token }),
      setSignupData: (signupData) => set({ signupData }),
    }),
    {
      name: "user",
    }
  )
);

export default useUserStore;
