import { useState } from "react";

export default function usePromiseHandler() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [result, setResult] = useState(false);
  const [success, setSuccess] = useState(false);

  const executePromise = async (promise) => {
    setLoading(true);
    setError(false);
    setResult(false);
    setSuccess(false);

    promise
      .then((response) => {
        setResult(response);
        setSuccess(true);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  };

  return {
    loading,
    error,
    result,
    success,
    executePromise,
  };
}
