import { useState, useEffect } from "react";
import axios from "axios";

const useFetchResource = (apiUrl, axiosConfig = {}) => {
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await axios.get(apiUrl, axiosConfig);
        setData(response.data);
      } catch (error) {
        setError(true);
      }

      setLoading(false);
    };

    fetchData();
  }, [apiUrl, axiosConfig]);

  return { data, isLoading, isError };
};

export default useFetchResource;
