import {useSyncExternalStore} from "react";

const useIsMounted = () => {
    return useSyncExternalStore(
        () => () => {
        },  // Подписка (пустая, т.к. не нужно обновляться)
        () => true,      // getServerSnapshot — на сервере → false
        () => false      // getSnapshot — на клиенте → true
    );
};
export default useIsMounted;
