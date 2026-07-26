export const sanitizeString = (unsafeString: string): string => {
    if (!unsafeString) return "";

    // 1. Удаляем HTML-теги
    let sanitizedString = unsafeString.replace(/<[^>]*>/g, '');
    // 2. Удаляем javascript: протокол
    sanitizedString = sanitizedString.replace(/javascript:/gi, '');
    // 3. Удаляем обработчики событий (onclick, onload и т.д.)
    sanitizedString = sanitizedString.replace(/on\w+=/gi, '');

    // 4. Экранируем опасные символы
    sanitizedString = sanitizedString
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/'/g, '&#x39;')
        .replace(/\//g, '&#x2F;');

    return sanitizedString;
}