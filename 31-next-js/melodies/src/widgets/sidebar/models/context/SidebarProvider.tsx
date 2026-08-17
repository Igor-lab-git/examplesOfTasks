"use client";
import {createContext, useState} from 'react';
import {getValueLocalStorage, setValueLocalStorage} from "@/shared/lib";
import useMediaQuery from "@/shared/lib/hooks/useMediaQuery";

interface ISidebarContext {
    isLaptop: boolean;
    isVisible: boolean;
    toggleSidebar: () => void;
}

interface ISidebarProvider {
    children: React.ReactNode;
}

const SIDEBAR_PROVIDER_KEY = "sidebar"

export const SidebarContext = createContext<ISidebarContext | null>(null);

const SidebarProvider = ({children}: ISidebarProvider) => {
    const [isOpen, setIsOpen] = useState(() => {
       const getValue =  getValueLocalStorage(SIDEBAR_PROVIDER_KEY);
        return getValue !== null && getValue !== undefined && typeof getValue === "boolean" ? getValue : true;
    });
    const isLaptop = useMediaQuery('(max-width: 1024.98px)');

    const isVisible = isLaptop ? false : isOpen;

    const toggleSidebar = () => {
        setIsOpen(prev => {
            const newValue = !prev;
            setValueLocalStorage(SIDEBAR_PROVIDER_KEY, newValue);
            return newValue;
        });
    }

    return (
        <SidebarContext.Provider value={{isLaptop, isVisible, toggleSidebar}}>
            {children}
        </SidebarContext.Provider>
    );
};

export default SidebarProvider;