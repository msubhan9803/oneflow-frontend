import { useState } from "react";

export default function usePromiseHandler() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [result, setResult] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState(false);

  const executePromise = async (promise) => {
    setLoading(true);
    setError(false);
    setResult(false);
    setSuccess(false);
    setFailure(false);

    return promise
      .then((response) => {
        setResult(response);
        setSuccess(true);
      })
      .catch((error) => {
        setError(error);
        setFailure(true);
        throw error;
      })
      .finally(() => setLoading(false));
  };

  return {
    loading,
    error,
    result,
    success,
    failure,
    executePromise,
  };
}
