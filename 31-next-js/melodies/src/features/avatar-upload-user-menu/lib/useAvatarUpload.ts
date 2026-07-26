import { TOAST_POSITION } from "@/shared";
import { setValueLocalStorage, useMenuProvider } from "@/shared/lib";
import { toast } from "@/shared/ui/HotToast/lib/toast";
import { TOAST_MESSAGES } from "./constants";

export const useAvatarUpload = () => {
    const { setAvatarUrl, setIsUploading } = useMenuProvider();

    const upLoadAvatarImage = async (file: File) => {

        if (file.size > 5 * 1024 * 1024) {
            toast.error(TOAST_MESSAGES.FILE_TOO_BIG, TOAST_POSITION.BOTTOM_RIGHT, 3000)
            return;
        };

        if (!file.type.startsWith("image")) {
            toast.error(TOAST_MESSAGES.INVALID_FILE_TYPE, TOAST_POSITION.BOTTOM_RIGHT, 3000)
            return;
        };

        setIsUploading(true);

        try {
            const formData = new FormData();
            formData.append("image", file);

            const responseSend = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_API_KEY_IMGBB || ''}`, {
                method: "POST",
                body: formData
            });

            const result = await responseSend.json();

            if (result.success) {
                const image = result.data.url;
                setValueLocalStorage("userAvatar", image)
                setAvatarUrl(image);
                return true;
            } else {
                console.error(TOAST_MESSAGES.CONNECTION_ERROR, result);
            }
        } catch (error) {
            console.error(TOAST_MESSAGES.UPLOAD_ERROR, error);
        } finally {
            setIsUploading(false);
        }
    };

    return { upLoadAvatarImage }
}