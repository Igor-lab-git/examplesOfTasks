import {useContext} from "react";
import {SidebarContext} from "@/widgets/sidebar/models/context/SidebarProvider";

const useSidebarProvider = () =>  {
    const context = useContext(SidebarContext);

    if(!context) {
        throw new Error('useSidebarProvider must be used within useSidebarProvider');
    }

    return context;
};

export default useSidebarProvider;