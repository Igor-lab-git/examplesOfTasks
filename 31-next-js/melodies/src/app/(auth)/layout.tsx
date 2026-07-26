import style from "./authMain.module.scss";

export default function AuthLayout({children}: Readonly<{ children: React.ReactNode }>) {
    return (
        <main className={style.layoutAuth}>
            {children}
        </main>
    );
};