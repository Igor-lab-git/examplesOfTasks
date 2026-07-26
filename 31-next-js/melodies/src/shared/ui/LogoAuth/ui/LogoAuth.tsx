import Link from "next/link";
import { NAVIGATION_LINKS_SIDEBAR } from "@/shared/constants/navigation";
import Image from "next/image";
import logoImageLogin from "@/shared/assets/icons/logo/logo-image-login.svg";
import logoImageLoginTablet from "@/shared/assets/icons/logo/media/logo-image-login-tablet.svg";
import logoImageLoginMobile from "@/shared/assets/icons/logo/media/logo-image-login-mobile.svg";

const LogoAuth = () => {
    return (
        <Link
            href={NAVIGATION_LINKS_SIDEBAR.home.href}>
            <picture>
                <source
                    srcSet={logoImageLoginMobile.src}
                    media="(max-width: 640.98px)"
                    width={150}
                    height={154}
                />
                <source
                    srcSet={logoImageLoginTablet.src}
                    media="(max-width: 868.98px)"
                    width={190}
                    height={196}
                />
                <Image
                    src={logoImageLogin}
                    alt="App Melodies logo"
                    width={235}
                    height={242} />
            </picture>
        </Link>
    )
};

export default LogoAuth;
