"use client";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";

interface IUserDisplayName {
    className?: string;
    fallback?: string;
};

const UserDisplayName = ({ className, fallback = "Guest" }: IUserDisplayName) => {
    const userName = useSelector((state: RootState) => state.auth.user);

    return (
        <span className={className}>
            {userName?.loginName || fallback}
        </span>
    )
};

export default UserDisplayName;
