import HeaderContent from "@/widgets/header/ui/HeaderContent/HeaderContent";
import HeaderNavigation from "@/widgets/header/ui/HeaderNavigation/HeaderNavigation";
import HeaderUserControls from "@/widgets/header/ui/HeaderUserControls/HeaderUserControls";
import style from "./Header.module.scss";import {SearchInput} from "@/features/searchInputHeader";

const Header = () => {

    return (
        <div className={style.headerContainer}>
            <SearchInput />
            <HeaderContent>
                <HeaderNavigation />
                <HeaderUserControls />
            </HeaderContent>
        </div>
    )
};

export default Header;
