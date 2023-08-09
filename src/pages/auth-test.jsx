import { AUTH_STATUS } from "@/lib/constants";
import useAuth from "@/lib/hooks/useAuth";
import useIsClientSide from "@/lib/hooks/useIsClientSide";

export default function AuthTest() {
  const { user, token, status } = useAuth();
  const isClientSide = useIsClientSide();

  if (status === AUTH_STATUS.loading || !isClientSide) return "Loading...";

  return (
    <div className="m-8">
      <div className="card p-4 mb-4">
        <h2>User</h2>
        <pre>{JSON.stringify(user, null, 2)}</pre>
      </div>

      <div className="card p-4 mb-4">
        <h2>Token</h2>
        <pre>{JSON.stringify(token, null, 2)}</pre>
      </div>

      <div className="card p-4">
        <h2>Status</h2>
        <pre>{status}</pre>
      </div>
    </div>
  );
}

AuthTest.auth = true;
