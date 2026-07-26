"use client";
import style from "./Spinner.module.scss";

interface ISpinner {
    className?: string;
    size?: number;
    speed?: number;
    color?: string;
    thickness?: number;
    text?: string
};

const Spinner = ({
    className = "",
    size = 18,
    speed = 0.8,
    color = "#fff",
    thickness = 2,
    text = ""
}: ISpinner) => {
    return (
        <div className={style.spinnerWrapper}>
            <span
                className={`${style.spinner} ${className}`}
                style={{
                    width: size,
                    height: size,
                    borderTopColor: color,
                    borderWidth: thickness,
                    animation: `spin ${speed}s linear infinite`,
                }}>
            </span>
            {text && <span className={style.spinnerText}>{text}</span>}
        </div>
    )
};

export default Spinner;
