import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AUTH_STATUS } from "../constants";

const useUserStore = create(
  persist(
    (set) => ({
      user: undefined,
      status: AUTH_STATUS.unauthenticated,
      token: undefined,
      signupData: undefined,
      setUser: (user) => set({ user }),
      setStatus: (status) => set({ status }),
      setToken: (token) => set({ token }),
      setSignupData: (signupData) => set({ signupData }),
      clearAll: () =>
        set({
          user: undefined,
          status: AUTH_STATUS.unauthenticated,
          token: undefined,
          signupData: undefined,
        }),
    }),
    {
      name: "user",
    }
  )
);

export default useUserStore;
