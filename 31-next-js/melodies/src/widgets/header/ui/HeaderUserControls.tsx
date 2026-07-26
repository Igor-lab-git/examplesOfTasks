"use client";
import { useEffect, useState } from 'react'
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { UserMenuProvider } from '@/shared/lib/contexts/UserMenuProvider';
import { UserProfileControls } from '@/widgets/user-menu';
import AuthControls from '@/features/auth-controls/ui/AuthControls';

const HeaderUserControls = () => {
    const [isClient, setIsClient] = useState<boolean>(false);
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const showAuthLinks = !isClient || !user;

    if (showAuthLinks) {
        return (
            <AuthControls />
        )
    };

    return (
        <>
            <UserMenuProvider>
                <UserProfileControls />
            </UserMenuProvider>
        </>
    );
};

export default HeaderUserControls;
