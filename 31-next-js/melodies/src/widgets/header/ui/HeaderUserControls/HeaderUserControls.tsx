"use client";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { UserProfileControls } from '@/widgets/user-menu';
import {AuthControls} from "@/features";
import { UserMenuProvider } from '@/shared/lib/contexts/UserMenuProvider';
import useIsMounted from "@/shared/lib/hooks/useIsMounted";

const HeaderUserControls = () => {
    const isMounted = useIsMounted()
    const { user } = useSelector((state: RootState) => state.auth);

    const showAuthLinksForServer = !isMounted || !user;

    if (showAuthLinksForServer) {
        return (
            <AuthControls />
        )
    }

    return (
        <>
            <UserMenuProvider>
                <UserProfileControls />
            </UserMenuProvider>
        </>
    );
};

export default HeaderUserControls;
