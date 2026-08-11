import {useEffect, useState} from "react";

export const useLocalStorage = <T, K extends  string>(initValue: T, key: K) => {
    const [value, setValue] = useState<T>(() => {
        try {
            const getValue = localStorage.getItem(key);
            return getValue ? JSON.parse(getValue) : initValue;
        } catch {
            return  initValue;

        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error writing to localStorage:', e);
        }
    }, [value, key]);

    useEffect(() => {
        const handleEventLocalStorage = (e: StorageEvent) => {
            if(e.key === key && e.newValue !== null) {
                setValue(JSON.parse(e.newValue));
            }
        };

        window.addEventListener('storage', handleEventLocalStorage);

        return () => window.removeEventListener('storage', handleEventLocalStorage);
    }, [key]);

    return [value, setValue] as const;
};