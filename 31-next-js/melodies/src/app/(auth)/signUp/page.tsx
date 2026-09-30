import style from "@/app/(auth)/authMain.module.scss";
import { AuthForm, AuthTitle } from "@/features";import { LogoAuth } from "@/shared/ui/LogoAuth";
import {AUTH_PAGES_CONFIG, NAVIGATION_AUTH_LINKS} from "@/shared/constants/navigation";
import { AuthRedirect } from "@/shared";

export const metadata = {
    title: "App Melodies Registration page",
    description: "App Melodies Registration page, create a new account.",
};

const SignUpPage = () => {

    return (
        <section  className={style.sectionLoginPage}>
            <LogoAuth />
            <AuthTitle
                title={NAVIGATION_AUTH_LINKS.signUp.title} />
            <AuthForm
                isSignUp={true} />
            <AuthRedirect
                accountQuestion={AUTH_PAGES_CONFIG.signUp.question}
                href={NAVIGATION_AUTH_LINKS.login.href}
                nameLink={NAVIGATION_AUTH_LINKS.login.label} />
        </section>
    )
};

export default SignUpPage;
