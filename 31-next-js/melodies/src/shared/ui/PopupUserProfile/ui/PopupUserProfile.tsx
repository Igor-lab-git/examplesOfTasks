"use client";
import { PopupMenu } from "@codeshumon/popup-menu";
import { ReactNode, useState } from "react";
import { AvatarButton } from "../../AvatarButton";
import { TPopupTrigger } from "@/shared/constants/popupAvatarButoon";

interface IPopupUserProfile {
    children: ReactNode;
    menuClassName?: string;
    triggerProps: TPopupTrigger;
    position: string;
};

const PopupUserProfile = ({ children, menuClassName, triggerProps, position }: IPopupUserProfile) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => setIsOpen(prev => !prev);
    const handleOpenChange = (open: boolean) => setIsOpen(open);

    return (
        <div>
            <PopupMenu
                trigger={
                    <AvatarButton
                        triggerProps={triggerProps}
                        isOpenDropdown={isOpen}
                        onClick={toggleOpen} />}
                menuClassName={menuClassName}
                isOpen={isOpen}
                noDefaultStyle={true}
                position={position}
                aria-label="Context menu"
                onOpenChange={handleOpenChange}
                viewportPadding={3}>
                {children}
            </PopupMenu>
        </div >
    )
};

export default PopupUserProfile;
