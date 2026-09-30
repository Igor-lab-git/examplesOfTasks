import style from "./authMain.module.scss";

export default function AuthLayout({children}: Readonly<{ children: React.ReactNode }>) {
    return (
        <section className={style.layoutAuth}>
            {children}
        </section>
    );
};