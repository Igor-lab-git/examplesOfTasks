import { LogoAuth } from "@/shared/ui/LogoAuth";
import { NAVIGATION_AUTH_LINKS } from "@/shared/constants/navigation";
import { AuthForm, AuthTitle } from "@/features";
import { AuthRedirect } from "@/shared";
import style from "@/app/(auth)/authMain.module.scss";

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
                accountQuestion={NAVIGATION_AUTH_LINKS.signUp.question}
                href={NAVIGATION_AUTH_LINKS.login.href}
                nameLink={NAVIGATION_AUTH_LINKS.login.label} />
        </section>
    )
};

export default SignUpPage;
