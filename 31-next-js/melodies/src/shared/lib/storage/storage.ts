export const setValueLocalStorage = <K extends string, T>(key: K, value: T): void => {
    if (typeof window === 'undefined') return;
    try {
        if (value !== undefined) {
            localStorage.setItem(key, JSON.stringify(value));
        }
    } catch (error) {
        console.error('Error writing to localStorage:', error);
    }
};

export const getValueLocalStorage = <K extends string, T>(key: K): T | null => {
    if (typeof window === 'undefined') return null;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : null;
    } catch (error) {
        console.error('Error writing to localStorage:', error);
        return null;
    }
};

export const removeValueLocalStorage = <K extends string>(key: K): void => {
    if (typeof window === 'undefined') return;

    try {
        if (key) {
            localStorage.removeItem(key);
        }
    } catch (error) {
        console.error('Error writing to localStorage:', error);
    }
};


