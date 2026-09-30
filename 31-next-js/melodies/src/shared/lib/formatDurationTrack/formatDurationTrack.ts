export const formatDurationTrack = (seconds: number) => {
    if(!seconds || seconds <= 0) return `0:00`;

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${minutes}:${secs.toString().padStart(2, "0")}`;
}