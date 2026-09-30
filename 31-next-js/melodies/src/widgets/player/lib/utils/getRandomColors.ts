export const getRandomColor = (arrayColors: readonly string[]): string => {
    const index = Math.floor(Math.random() * arrayColors.length);
    return arrayColors[index]
}