import { useEffect, useState } from "react";

const useValidateFieldInput = (valueString: string): string => {
    const [error, setError] = useState<string | "">("");

    useEffect(() => {
        const trimmed = valueString.trim();

        if (!trimmed || trimmed.length < 1) {
            setError("The field must not be empty!");
        } else if (trimmed.length < 3) {
            setError("Minimum of 3 characters");
        } else {
            setError("");
        }

    }, [valueString])

    return error;
};

export default useValidateFieldInput;