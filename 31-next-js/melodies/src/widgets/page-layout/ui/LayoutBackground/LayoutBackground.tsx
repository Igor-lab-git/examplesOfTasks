import {ReactNode} from "react";
import style from "./LayoutBackground.module.scss"

interface ILayoutBackground {
    children: ReactNode;
    backgroundImage?: string;
    backgroundColor?: string;
}

const LayoutBackground = ({children, backgroundImage, backgroundColor}: ILayoutBackground) => {
    const backgroundStyle =  {
        ...(backgroundImage && {backgroundImage: `url(${backgroundImage})`}),
        ...(backgroundColor && {backgroundColor}),
    };

    return (
        <div className={style.layoutBackground}
            style={backgroundStyle}>
            {children}
        </div>
    );
};

export default LayoutBackground;