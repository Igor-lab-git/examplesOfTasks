import style from "./AuthTitle.module.scss";

interface IAuthTitle {
    title?: string;
}

const AuthTitle = ({ title }: IAuthTitle) => {

    const titleAuth = title ?? "Login To Continue";

    return (
        <>
            <h1 className={style.authTitle}>{titleAuth}</h1>
        </>
    )
};

export default AuthTitle;
