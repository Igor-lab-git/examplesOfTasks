import { LogoAuth } from "@/shared/ui/LogoAuth";
import { AUTH_PAGES_CONFIG, NAVIGATION_AUTH_LINKS } from "@/shared/constants/navigation";
import { AuthRedirect } from "@/shared";
import { AuthForm, AuthTitle } from "@/features";
import style from "../authMain.module.scss";

export const metadata = {
    title: "App Melodies, Log in",
    description: "App Melodies Registration page, log in to your account.",
};

const LoginPage = () => {
    return (
        <section className={`${style.sectionLoginPage} container-main`}>
            <LogoAuth />
            <AuthTitle
                title={AUTH_PAGES_CONFIG.login.title} />
            <AuthForm />
            <AuthRedirect
                accountQuestion={AUTH_PAGES_CONFIG.login.question}
                href={NAVIGATION_AUTH_LINKS.signUp.href}
                nameLink={NAVIGATION_AUTH_LINKS.signUp.label} />
        </section>
    )
};

export default LoginPage;
