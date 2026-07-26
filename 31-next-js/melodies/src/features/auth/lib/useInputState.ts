import { sanitizeString } from "@/shared";
import { useState } from "react";

const useInputState = (initialValue: string = "") => {
    const [inputValue, setInputValue] = useState<string | "">(initialValue);

    const setInputCredentials = (string: string) => {
        const sanitized = sanitizeString(string);
        setInputValue(sanitized as string);
    };

    const resetInputCredentials = () => {
        setInputValue("");
    };

    return {
        inputValue,
        setInputCredentials,
        resetInputCredentials,
    } as const;
};

export default useInputState;