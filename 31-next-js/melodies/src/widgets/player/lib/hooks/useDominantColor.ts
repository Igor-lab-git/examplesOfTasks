import {getColorSync} from 'colorthief';
import {useEffect, useState} from "react";
import {getRandomColor} from "@/widgets/player/lib/utils/getRandomColors";
import {PLAYER_FALLBACK_COLORS} from "@/widgets/player/config/costants";

export interface IColor {
    hex: string;
    css: string;
    textColor: string;
    isDark: boolean;
}

export const useDominantColor = (imageUrl?: string) => {
    const [color, setColor] = useState<IColor | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        if (!imageUrl) {
            setError(null);
            return;
        }

        let isCancelled = false;
        setIsLoading(true);
        setError(null);

        const image = new Image();
        image.crossOrigin = 'Anonymous';
        image.src = imageUrl;

        image.onload = () => {
            try {
                if (isCancelled) return;

                const result = getColorSync(image);
                const hexColor = result?.hex() ?? "";
                const isDark = result?.isDark ?? true;

                const finalColor = isDark ? hexColor : getRandomColor(PLAYER_FALLBACK_COLORS);

                setColor({
                    hex: finalColor,
                    css: result?.css() ?? "",
                    textColor: result?.textColor ?? "",
                    isDark: result?.isDark ?? true,
                });
            } catch (error) {
                setError("Failed to extract the color");
                console.error(error)
            } finally {
                setIsLoading(false);
            }
        }

        image.onerror = () => {
            if (isCancelled) return;
            setError("Failed to load the image");
            setIsLoading(false);
        }

        return () => {
            isCancelled = true;
        }
    }, [imageUrl]);

    return {
        color,
        error,
        isLoading
    }
}