import { useDispatch } from "react-redux";
import {useLogoutMutation} from "@/shared/lib/store/reducers/melodiesStoreApi";
import {logoutActionSlice} from "@/shared/lib/store/reducers/authSlice";

export const useLogout = () => {
    const dispatch = useDispatch();
    const [logoutMutation] = useLogoutMutation();

    const handleLogout = async () => {
        const refreshToken = localStorage.getItem("refreshToken");

        if (refreshToken) {
            try {
                await logoutMutation({ refreshToken }).unwrap()
            } catch (e) {
                console.error(e);
            }
        }

        dispatch(logoutActionSlice());
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("accessToken");
    };

    return {handleLogout};
}