"use client";
import { Spinner } from "../../Spinner";
import style from "./ButtonAuthForm.module.scss";

interface IButtonAuthForm {
    typeButton: "button" | "submit" | "reset";
    isLoading: boolean;
    buttonName: string;
};

const ButtonAuthForm = ({ typeButton, isLoading, buttonName = "" }: IButtonAuthForm) => {

    const renderContent = () => {
        return isLoading
            ? < Spinner
                className={""}
                size={18}
                speed={0.8}
                color={"#fff"}
                thickness={2}
                text="Please wait..." />
            : buttonName;
    };

    return (
        <>
            <button
                type={typeButton}
                disabled={isLoading}
                aria-label={isLoading ? "Please wait" : buttonName}
                className={`${style.buttonLoginForm} ${style.spinner}`}>
                {renderContent()}
            </button>
        </>
    )
};

export default ButtonAuthForm;
