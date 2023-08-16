import useAuth from "./useAuth";

export default function useAuthHeaders() {
  const { token } = useAuth();

  if (!token) return {};

  return {
    Authorization: `Bearer ${token.token}`,
  };
}
