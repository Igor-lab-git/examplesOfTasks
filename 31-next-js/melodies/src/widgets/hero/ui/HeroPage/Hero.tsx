import { ReactNode } from 'react';
import {Header} from "@/widgets/header";
import style from "./Hero.module.scss";

interface IHero {
    customClassName?: string;
    backgroundImage?: string;
    children?: ReactNode;
};

const Hero = ({customClassName, backgroundImage, children}: IHero) => {
    return (
        <section
            className={`${customClassName} ${style.hero}`} 
            style={{backgroundImage: `url(${backgroundImage})`}}>
            <Header />
            {children}
        </section>
    )
};

export default Hero;

