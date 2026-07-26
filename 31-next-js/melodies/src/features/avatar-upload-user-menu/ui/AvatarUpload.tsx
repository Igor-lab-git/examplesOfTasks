"use client";
import { useEffect, useRef, useState } from "react";
import { PopupUserProfile } from "@/shared";
import { removeValueLocalStorage } from "@/shared/lib/storage/storage";
import { useMenuProvider } from "@/shared/lib";
import AvatarActions from "./AvatarActions";
import { POPUP_AVATAR_BUTTON } from "@/shared/constants/popupAvatarButoon";
import { useAvatarUpload } from "../lib/useAvatarUpload";
import FileInput from "./FileInput";

export const AvatarUpload = () => {
    const [avatarFileInput, setAvatarFileInput] = useState<File | null>(null);
    const inputFileRef = useRef<HTMLInputElement>(null);
    const { setAvatarUrl } = useMenuProvider();
    const { upLoadAvatarImage } = useAvatarUpload();

    const resetInputRef = () => {
        if (inputFileRef.current) {
            inputFileRef.current.value = "";
        };
        setAvatarFileInput(null);
    };

    const handleUpload = async () => {
        if (!avatarFileInput) return
        const isSuccess = await upLoadAvatarImage(avatarFileInput);
        if (isSuccess) {
            resetInputRef();
        }
    };

    useEffect(() => {
        if (avatarFileInput) {
            handleUpload();
        };
    }, [avatarFileInput]);

    const openInputFile = () => {
        if (inputFileRef.current) {
            inputFileRef.current?.click();
        };
    };

    const handleDeleteAvatar = () => {
        setAvatarUrl("");
        resetInputRef();
        removeValueLocalStorage("userAvatar");
    };

    return (
        <>
            <div>
                <PopupUserProfile
                    position="bottom-center"
                    triggerProps={POPUP_AVATAR_BUTTON.AVATAR_UPLOAD}>
                    <AvatarActions
                        onClick={openInputFile}
                        handleDeleteAvatar={handleDeleteAvatar} />
                </PopupUserProfile>
                <div>
                    <FileInput
                        inputRef={inputFileRef}
                        onSelectFile={(file) => setAvatarFileInput(file)} />
                </div>
            </div>
        </>
    )
}

export default AvatarUpload;
