import useUserStore from "./useUserStore";

// A utility function to clear the user store
export const clearUserStore = () => {
  const { clearAll } = useUserStore.getState(); // access state without React hook
  clearAll();
};
