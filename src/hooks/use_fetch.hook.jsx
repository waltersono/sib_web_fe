import { useEffect, useState } from "react";

const useFetch = (url, options = null, test = null) => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      try {
        const response = await fetch(url, options);

        const data = await response.json();

        if (data.status === "success") {
          setResult(data.data);
        } else {
          console.log(data);
        }
      } catch (e) {
        console.log(e);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [test]);

  return [isLoading, result];
};

export default useFetch;
