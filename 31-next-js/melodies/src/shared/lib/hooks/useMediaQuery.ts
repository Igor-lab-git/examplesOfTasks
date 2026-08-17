import {useEffect, useState} from "react";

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