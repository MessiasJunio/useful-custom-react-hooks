import useWindowSize from "./useWindowSize";

export default function WindowSize() {
  const { width, height } = useWindowSize();

  return (
    <>
      <div>
        {width} x {height}
      </div>
      {width < 768 && <span>This is a mobile device</span>}
      {width >= 768 && <span>This is a desktop device</span>}
    </>
  );
}
