import { useEffect, useState } from "react";

export default function useWindowWidth(defaultValue) {
  const [width, setWidth] = useState(defaultValue || 1024);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}
