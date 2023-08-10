import { useState } from "react";

export default function usePromiseHandler() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const executePromise = async (promiseFunction) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await promiseFunction();
      setResult(response);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    result,
    executePromise,
  };
}
