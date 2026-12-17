import { useEffect, useState } from "react"

export const useDataFetch = (url: string) => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(url)
            .then((data) => data.json())
            .then(setData)
            .catch(setError)
            .finally(() => setIsLoading(false))
    }, [url])

    return {data, isLoading, error}
}