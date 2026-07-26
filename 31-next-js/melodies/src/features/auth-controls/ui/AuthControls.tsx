"use client";
import { NAVIGATION_AUTH_LINKS } from "@/shared/constants/navigation";
import AuthControlsLink from './AuthControlsLink';
import style from "./AuthControls.module.scss";

const AuthControls = () => {

    const formattedAuthLinks = Object.values(NAVIGATION_AUTH_LINKS);

    return (
        <nav className={style.navigationAuth}>
            <ul className={`list-reset ${style.navigationList}`}>A
                {formattedAuthLinks.map((link) => (
                    <AuthControlsLink
                        key={link.href}
                        link={link} />
                ))}
            </ul>
        </nav>
    )

};

export default AuthControls;
