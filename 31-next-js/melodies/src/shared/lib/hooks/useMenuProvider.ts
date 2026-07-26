import { useContext } from "react"
import { UserMenuContext } from "../contexts/UserMenuProvider"

export const useMenuProvider = () => {
    const context = useContext(UserMenuContext);

    if (!context) {
        throw new Error("useMenuProvider must be used within UserMenuProvider")
    };

    return {
        avatarUrl: context.avatarUrl,
        setAvatarUrl: context.setAvatarUrl,
        isUploading: context.isUploading,
        setIsUploading: context.setIsUploading,
    };
};