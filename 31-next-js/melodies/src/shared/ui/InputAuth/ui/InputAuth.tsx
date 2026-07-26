'use client';
import style from "./InputLogin.module.scss";
import Image from "next/image";

interface IInputLogin {
    id: string;
    typeInput: string;
    labelInput: string;
    autoComplete: string;
    iconLetter?: string;
    placeholderInput: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    validateTextError: string;
    isFieldBlurred: boolean;
    badCredentialsAuth: string;
};

const InputAuth = ({
    id,
    typeInput,
    labelInput,
    autoComplete,
    iconLetter,
    placeholderInput,
    value,
    validateTextError,
    isFieldBlurred,
    badCredentialsAuth,
    onChange,
    onBlur,
}: IInputLogin) => {

    const setBorderErrorClass = () => {
        if( badCredentialsAuth.length > 0) {
            return style.isInvalid;
        }
        if (isFieldBlurred && validateTextError) {
            return style.isInvalid;
        };
        if (isFieldBlurred && !validateTextError && value && value.length > 0) {
            return style.isValid;
        };
        return "";
    };

    return (
        <div className={style.fieldInput}>
            {labelInput && (
                <label
                    className={style.inputLabel}
                    htmlFor={id}>{labelInput}
                </label>
            )}
            <div className={style.wrapperInput}>
                {iconLetter && (
                    <Image
                        className={style.inputIcon}
                        src={iconLetter}
                        alt={""} />
                )}
                <input
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    className={`${style.inputElement} ${setBorderErrorClass()}`}
                    type={typeInput}
                    placeholder={placeholderInput}
                    autoComplete={autoComplete}
                    required 
                    suppressHydrationWarning />
            </div>
            {isFieldBlurred && validateTextError ? (
                <span className={style.validateTextError}>{validateTextError}</span>
            ) : (
                null
            )}
        </div>
    )
};

export default InputAuth;
