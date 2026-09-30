"use client";
import Link from "next/link";
import style from "./AuthRedirect.module.scss";

interface IAuthRedirect {
    href: string;
    nameLink: string;
    accountQuestion?: string[];
}

const AuthRedirect = ({ href, nameLink, accountQuestion }: IAuthRedirect) => {

    const renderAccountQuestion = () => {
        return accountQuestion ? (
            <p className={style.question}>
                {accountQuestion[0]}
                <span> {accountQuestion[1]}</span>
            </p>
        ) : null;
    };

    return (
        <div className={style.authRedirect}>
            {renderAccountQuestion()}
            <Link
                className={style.authLink}
                href={href}>
                {nameLink}
            </Link>
        </div>
    )
};

export default AuthRedirect;
