import { Grid } from "antd";
import { useEffect, useState } from "react";

const { useBreakpoint } = Grid;
export const useBreakPoint = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isLargeDesktop, setIsLargeDesktop] = useState(false);
  const { xs, sm, md, lg, xl, xxl } = useBreakpoint();

  useEffect(() => {
    setIsMobile(!!xs);
    setIsTablet(!!sm || !!md);
    setIsDesktop(!!md || !!lg || !!xl || !!xxl);
  }, [xs, sm, md, lg, xl, xxl]);

  useEffect(() => {
    const updateLargeDesktop = () => setIsLargeDesktop(window.innerWidth > 1440);

    updateLargeDesktop();
    window.addEventListener("resize", updateLargeDesktop);
    return () => window.removeEventListener("resize", updateLargeDesktop);
  }, []);

  return { isMobile, isTablet, isDesktop, isLargeDesktop };
};
