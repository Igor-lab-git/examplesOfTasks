import {useEffect, useState} from "react";
import {BREAKPOINTS, TBreakpointKey} from "@/shared/config/media";

 const useMediaQuery = (query: string): boolean => {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(query);
        const handler = (e: MediaQueryListEvent) => setMatches(e.matches);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMatches(media.matches);
        media.addEventListener("change", handler);
        return () => media.removeEventListener("change", handler);
    }, [query]);

    return matches;
};

export default useMediaQuery;

export const useIsLaptop = () => useMediaQuery(BREAKPOINTS.LAPTOP);
export const useIsTablet = () => useMediaQuery(BREAKPOINTS.TABLET);
export const useIsMobile = () => useMediaQuery(BREAKPOINTS.MOBILE);
export const useIsMobile_s = () => useMediaQuery(BREAKPOINTS.MOBILE_S);

export const useBreakPoint = (key: TBreakpointKey) => {
    return useMediaQuery(BREAKPOINTS[key]);
};