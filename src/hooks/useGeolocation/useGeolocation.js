import { useEffect, useState } from "react";

/**
 * A Hook to get the the current geolocation
 * It's useful if want to check the customer current location
 *
 * @returns {object}
 */
const useGeolocation = (options) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [geolocation, setGeolocation] = useState({});

  useEffect(() => {
    const successHandler = (event) => {
      setLoading(false);
      setError(null);
      setGeolocation(event.coords);
    };

    const errorHandler = (event) => {
      setError(event);
      setLoading(false);
    };

    const geo = navigator.geolocation;
    geo.getCurrentPosition(successHandler, errorHandler, options);

    const watchId = geo.watchPosition(successHandler, errorHandler, options);

    return () => geo.clearWatch(watchId);
  }, [options]);

  return { loading, error, geolocation };
};

export default useGeolocation;
