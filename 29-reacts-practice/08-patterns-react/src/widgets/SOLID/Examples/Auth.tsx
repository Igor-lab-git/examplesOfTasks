// import { useState } from "react";
// import * as z from "zod";

// Стало (хорошо): каждая часть — отдельно.

// ts
// // schema.ts — ТОЛЬКО валидация
// import { z } from "zod";

// export const loginSchema = z.object({фысв
//   login: z.string().min(1, "Введите логин"),
//   password: z.string().min(1, "Введите пароль"),
// });

// export const registerSchema = z.object({
//   login: z.string().min(1, "Введите логин"),
//   password: z.string().min(6, "Минимум 6 символов"),
//   confirm: z.string().min(1, "Подтвердите пароль"),
// }).refine((d) => d.password === d.confirm, {
//   message: "Пароль не совпадает",
//   path: ["confirm"],
// });
// ts
// // api.ts — ТОЛЬКО запросы
// export async function loginApi(data: { login: string; password: string }) {
//   const res = await fetch("/api/login", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });
//   if (!res.ok) throw new Error("LOGIN_FAILED");
//   return res.json();
// }

// export async function registerApi(data: { login: string; password: string }) {
//   const res = await fetch("/api/register", {
//     method: "POST",
//     body: JSON.stringify(data),
//   });
//   if (!res.ok) throw new Error("REGISTER_FAILED");
//   return res.json();
// }
// ts



// // useAuth.ts — ТОЛЬКО логика
// import { useState } from "react";
// import { loginSchema, registerSchema } from "./schema";
// import { loginApi, registerApi } from "./api";

// export function useAuth() {
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   async function submit(mode: "login" | "register", data: Record<string, string>) {
//     const schema = mode === "login" ? loginSchema : registerSchema;
//     const parsed = schema.safeParse(data);
//     if (!parsed.success) {
//       setErrors(parsed.error.flatten().fieldErrors);
//       return;
//     }

//     setLoading(true);
//     try {
//       if (mode === "login") await loginApi(parsed.data);
//       else await registerApi(parsed.data);
//     } catch (e) {
//       setErrors({ form: e instanceof Error ? e.message : "Ошибка" });
//     } finally {
//       setLoading(false);
//     }
//   }

//   return { submit, loading, errors };
// }



// tsx
// // LoginForm.tsx — ТОЛЬКО рендер
// export function LoginForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
//   return (
//     <form action={onSubmit}>
//       <input name="login" placeholder="login" />
//       <input name="password" type="password" placeholder="password" />
//       <button type="submit">Войти</button>
//     </form>
//   );
// }

// // RegisterForm.tsx — ТОЛЬКО рендер
// export function RegisterForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
//   return (
//     <form action={onSubmit}>
//       <input name="login" placeholder="login" />
//       <input name="password" type="password" placeholder="password" />
//       <input name="confirm" type="password" placeholder="confirm" />
//       <button type="submit">Зарегистрироваться</button>
//     </form>
//   );
// }


//====================================
// S: валидация → schema.ts, запрос → api.ts, логика → useAuth, рендер → формы. У каждого — одна причина для изменения.

// O — Open/Closed
// Было (плохо): новый режим «восстановить пароль» → 5 правок в AuthPage.

// Стало (хорошо): новый режим = новый компонент. Старые не трогаем.

// tsx
// // ResetForm.tsx — новый режим, новый файл
// export function ResetForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
//   return (
//     <form action={onSubmit}>
//       <input name="login" placeholder="login" />
//       <button type="submit">Восстановить пароль</button>
//     </form>
//   );
// }
// tsx
// // AuthPage.tsx — только выбор формы
// "use client";
// import { useState } from "react";
// import { useAuth } from "./useAuth";
// import { LoginForm } from "./LoginForm";
// import { RegisterForm } from "./RegisterForm";
// import { ResetForm } from "./ResetForm";

// type Mode = "login" | "register" | "reset";

// export function AuthPage() {
//   const [mode, setMode] = useState<Mode>("login");
//   const { submit, loading, errors } = useAuth();

//   return (
//     <div>
//       {mode === "login" && <LoginForm onSubmit={(fd) => submit("login", Object.fromEntries(fd))} />}
//       {mode === "register" && <RegisterForm onSubmit={(fd) => submit("register", Object.fromEntries(fd))} />}
//       {mode === "reset" && <ResetForm onSubmit={...} />}

//       <button onClick={() => setMode("login")}>Войти</button>
//       <button onClick={() => setMode("register")}>Регистрация</button>
//       <button onClick={() => setMode("reset")}>Забыли пароль?</button>
//     </div>
//   );
// }
// O: новый режим → новый компонент. LoginForm и RegisterForm не трогаем. AuthPage — добавили одну строку.


//========================
// L — Liskov Substitution
// Было (плохо): LoginForm жёстко вызывает /api/login и редиректит на /history.

// Стало (хорошо): LoginForm принимает onSubmit пропсом — куда идти, какой API — решает родитель.

// tsx
// // LoginForm.tsx — не знает про API и навигацию
// export function LoginForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
//   return (
//     <form action={onSubmit}>
//       <input name="login" />
//       <input name="password" type="password" />
//       <button type="submit">Войти</button>
//     </form>
//   );
// }
// tsx
// // /login — обычный вход
// <LoginForm onSubmit={(fd) => loginApi(...).then(() => router.push("/history"))} />

// // /admin — админ-вход
// <LoginForm onSubmit={(fd) => adminLoginApi(...).then(() => router.push("/admin"))} />
// L: LoginForm подставляется везде — не ломает ожидания. Поведение зависит от onSubmit, не от внутреннего кода формы.


// ==========================
// I — Interface Segregation-- Разделение интерфейсов
// Было (плохо): один IAuthState с user, message, success, error — форма использует только error.

// Стало (хорошо): каждый хук/компонент — свой минимальный тип.

// ts
// // useAuth.ts — свой тип, только то, что нужно
// interface AuthState {
//   loading: boolean;
//   errors: Record<string, string>;
// }
// ts
// // user.ts — свой тип, только то, что нужно пользователю
// interface User {
//   id: string;
//   login: string;
//   // passwordHash НЕ здесь — он не нужен UI
// }
// tsx
// // UserCard.tsx — только name, не весь объект
// function UserCard({ name }: { name: string }) {
//   return <div>{name}</div>;
// }
// I: LoginForm принимает только onSubmit — не user, не message, не success. Каждый тип — минимальный.


// ========================
// D — Dependency Inversion---Инверсия зависимостей
// Было (плохо): LoginForm сам вызывает fetch('/api/login').

// Стало (хорошо): fetch — в api.ts, UI получает данные через хук/пропс.

// ts
// // api.ts — конкретная зависимость
// export async function loginApi(data: { login: string; password: string }) {
//   const res = await fetch("/api/login", { method: "POST", body: JSON.stringify(data) });
//   if (!res.ok) throw new Error("LOGIN_FAILED");
//   return res.json();
// }
// ts
// // useAuth.ts — зависит от абстракции (функции submit), не от fetch
// export function useAuth() {
//   async function submit(mode, data) {
//     // вызывает loginApi/registerApi — их можно замокать в тестах
//   }
//   return { submit };
// }
// ts
// // actions/auth.ts — server action
// "use server";
// import { loginApi } from "@/lib/api";
// import { redirect } from "next/navigation";

// export async function loginAction(formData: FormData) {
//   await loginApi({
//     login: String(formData.get("login")),
//     password: String(formData.get("password")),
//   });
//   redirect("/history");
// }
// tsx
// // LoginForm.tsx — не знает про fetch, получает action пропсом
// export function LoginForm({ action }: { action: (fd: FormData) => void }) {
//   return (
//     <form action={action}>
//       <input name="login" />
//       <input name="password" type="password" />
//       <button type="submit">Войти</button>
//     </form>
//   );
// }
// D: fetch — в api.ts/server action. LoginForm — не знает откуда данные. Тесты — замокать loginApi легко.



// Compout:
// Стало (с AuthTabs)
// AuthTabs забирает mode и setMode в себя (Context). AuthPage — только расставляет части.

// tsx
// // AuthTabs.tsx — один раз написал, везде используешь
// const Ctx = createContext<{ mode: string; setMode: (m: string) => void } | null>(null);

// export function AuthTabs({ defaultMode, children }: { defaultMode: string; children: ReactNode }) {
//   const [mode, setMode] = useState(defaultMode);
//   return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
// }

// function Tab({ mode, children }: { mode: string; children: ReactNode }) {
//   const ctx = useContext(Ctx)!;
//   return <button onClick={() => ctx.setMode(mode)}>{children}</button>;
// }

// function Panel({ mode, children }: { mode: string; children: ReactNode }) {
//   const ctx = useContext(Ctx)!;
//   return ctx.mode === mode ? <div>{children}</div> : null;
// }

// AuthTabs.Tab = Tab;
// AuthTabs.Panel = Panel;
// tsx
// // AuthPage.tsx — только расставляет части
// function AuthPage() {
//   const { submit } = useAuth();

//   return (
//     <AuthTabs defaultMode="login">
//       <AuthTabs.Tab mode="login">Вход</AuthTabs.Tab>
//       <AuthTabs.Tab mode="register">Регистрация</AuthTabs.Tab>

//       <AuthTabs.Panel mode="login">
//         <LoginForm onSubmit={(fd) => submit("login", Object.fromEntries(fd))} />
//       </AuthTabs.Panel>
//       <AuthTabs.Panel mode="register">
//         <RegisterForm onSubmit={(fd) => submit("register", Object.fromEntries(fd))} />
//       </AuthTabs.Panel>
//     </AuthTabs>
//   );
// }

// Итоговая таблица
// Принцип	Было	Стало	Где
// S	валидация+запрос+навигация+рендер в одном	каждая часть отдельно	schema.ts, api.ts, useAuth.ts, формы
// O	новый режим → 5 правок	новый режим → новый компонент	ResetForm.tsx, AuthPage только выбор
// L	LoginForm жёстко привязан к /api/login	onSubmit пропсом — подставляется везде	LoginForm не знает про API
// I	один IAuthState на всё	каждый тип минимальный	AuthState, User, UserCard
// D	fetch внутри компонента	fetch в api.ts/server action	loginAction, loginApi



// Как увидеть все 5 принципов одной таблицей
// Принцип	Что было нарушено	Что стало
// S	валидация + запрос + навигация + рендер — в одном AuthPage	schema / api / useAuth / формы — раздельно
// O	новый режим → 5 правок в одном файле	новый режим → новый компонент, старые не трогаем
// L	LoginForm жёстко привязан к /api/login	принимает onSubmit пропсом — подставляется везде
// I	один IAuthState с user, message, success, error — форма использует только error	каждый хук/компонент — свой минимальный тип
// D	fetch внутри компонента	fetch в api.ts/server action, UI получает пропсом


// Как запомнить — шпаргалка
// Буква	Принцип	Триггер	В React
// S	Одна ответственность	«компонент делает и то, и это»	Хук — логика, компонент — рендер
// O	Открыт для расширения	«новая фича → лезу в старый код»	Пропсы/слоты/children, не if в компоненте
// L	Подстановка	«вариант ломает ожидания»	Вариант поддерживает те же пропсы
// I	Разделение интерфейсов	«пропс принимаю, но не использую»	Только нужные пропсы
// D	Инверсия зависимостей	«компонент сам делает запрос»	Данные пропсом/хуком, не fetch в UI
