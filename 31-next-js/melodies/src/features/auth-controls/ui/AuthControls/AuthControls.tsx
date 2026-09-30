"use client";
import style from "./AuthControls.module.scss";
import AuthControlsLink from "@/features/auth-controls/ui/AuthControlsLink/AuthControlsLink";import { NAVIGATION_AUTH_LINKS } from "@/shared/constants/navigation";

const AuthControls = () => {

    const formattedAuthLinks = Object.values(NAVIGATION_AUTH_LINKS);

    return (
        <nav className={style.navigationAuth}>
            <ul className={`list-reset ${style.navigationList}`}>
                {formattedAuthLinks.map((link) => (
                    <AuthControlsLink
                        key={link.href}
                        to={link.href}
                        label={link.label}
                        title={link.title}/>
                ))}
            </ul>
        </nav>
    )

};

export default AuthControls;
