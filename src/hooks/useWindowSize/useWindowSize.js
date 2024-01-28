import { useEffect, useState } from "react";

/**
 * A Hook to get the width and height in px of the window page
 * It's useful if want to render diferent data depends on screen size 
 * 
 * Example: on mobile or desktop screen
 * @returns {object}
 */
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleWindowResize);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  return windowSize;
};

export default useWindowSize;
