import { useEffect, useState } from "react";

const baseURL = "http://localhost:5500/data";

export const useFetchData = () => {
  const [people, setPeople] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const getData = async () => {
    try {
      const response = await fetch(baseURL);
      if (!response.ok) {
        throw new Error("Sorry, somthing went wrong. Please try again :(");
      }
      const data = await response.json();
      setPeople(data);
    } catch (error) {
      setIsError(!isError);
      setErrorMsg(error.message);
    } finally {
      setIsLoading(!isLoading);
    }
  };

  useEffect(() => {
    setTimeout(() => getData(), 3000);
  }, []);

  return { people, isLoading, isError, errorMsg };
};
