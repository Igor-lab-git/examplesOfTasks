"use client";
import {ReactNode, useState} from 'react';
import PopupMobileManu from "@/widgets/header/ui/PopupMobileManu/PopupMobileManu";
import {BurgerButton} from "@/shared";

interface IHeaderMenu {
    children: ReactNode;
    isLaptop: boolean;
}

const HeaderMenu = ({children, isLaptop}: IHeaderMenu) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => {
        setIsOpen(prevState => !prevState);
    };

    return (
        <div style={{position: 'relative'}}>
            {isLaptop && (
                <BurgerButton
                    variant={"lines"}
                    onClick={handleToggle}
                    title={isOpen ? "close button" : "burger button"}
                    ariaLabel={isOpen ? "close navigation" : "open navigation"}/>
            )}
            <PopupMobileManu
                isOpen={isOpen}
                onClose={handleToggle}>
                {children}
            </PopupMobileManu>
        </div>
    );
};

export default HeaderMenu;