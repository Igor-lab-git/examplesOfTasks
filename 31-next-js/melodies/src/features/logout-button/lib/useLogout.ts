import { logoutActionSlice } from "@/store/reducers/authSlice";
import { useLogoutMutation } from "@/store/reducers/melodiesStoreApi";
import { useDispatch } from "react-redux";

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
        };

        dispatch(logoutActionSlice());
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("accessToken");
    };

    return {handleLogout};
}