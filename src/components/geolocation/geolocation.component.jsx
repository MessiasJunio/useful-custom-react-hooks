import useGeolocation from "../../hooks/useGeolocation/useGeolocation";

const Geolocation = () => {
  const {
    loading,
    error,
    geolocation: { latitude, longitude },
  } = useGeolocation();

  return (
    <>
      <div>Loading: {loading.toString()}</div>
      <div>Error: {error?.message}</div>
      <div>{`${latitude},${longitude}`}</div>
    </>
  );
};

export default Geolocation;
