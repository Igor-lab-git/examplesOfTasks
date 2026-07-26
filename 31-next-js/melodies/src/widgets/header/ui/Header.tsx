import {SearchInput} from "@/features/searchInputHeader";
import HeaderNavigation from "@/widgets/header/ui/HeaderNavigation";
import HeaderUserControls from "./HeaderUserControls";
import style from "./Header.module.scss";

const Header = () => {
    return (
        <div className={style.headerContainer}>
            <SearchInput />
            <HeaderNavigation />
            <HeaderUserControls />
        </div>
    )
};

export default Header;
