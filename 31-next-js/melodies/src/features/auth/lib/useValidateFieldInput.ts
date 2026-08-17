import {useMemo} from "react";

const useValidateFieldInput = (valueString: string): string => {

    return useMemo(() => {
        const trimmed = valueString.trim();

        if (!trimmed || trimmed.length < 1) {
            return "The field must not be empty!";
        } else if (trimmed.length < 3) {
            return "Minimum of 3 characters";
        } else {
            return "";
        }
    }, [valueString]);

};

export default useValidateFieldInput;