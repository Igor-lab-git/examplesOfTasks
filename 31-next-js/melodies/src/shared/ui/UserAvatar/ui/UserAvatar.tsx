"use client";
import Image from "next/image";
import iconUserProfile from "../../../assets/icons/user-profile/icon-user-avatar.svg";
import { useMenuProvider } from "@/shared/lib";
import style from "./UserAvatar.module.scss";

interface IUserAvatar {
    onClick?: () => void
    width: number;
    height: number;
};

const UserAvatar = ({ onClick, width, height }: IUserAvatar) => {
    const { avatarUrl, isUploading } = useMenuProvider();

    return (
        <div
            className={`${isUploading ? style.loading : style.hasLoad} ${style.avatarWrapper} `}
            onClick={onClick} 
            tabIndex={0}>
            <Image
                src={avatarUrl ? avatarUrl : iconUserProfile}
                width={width}
                height={height}
                alt="user avatar"
                style={{ borderRadius: "50%", objectFit: "cover", cursor: "pointer" }} />
        </div>
    )
};

export default UserAvatar;
