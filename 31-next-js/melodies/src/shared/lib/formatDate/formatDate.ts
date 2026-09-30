export const formatDate = (iso: string | null): string => {
    return iso ? new Date(iso).toLocaleDateString("ru-RU",{
        day: "numeric",
        month: "long",
        year: "numeric",
    }) : "-";
}