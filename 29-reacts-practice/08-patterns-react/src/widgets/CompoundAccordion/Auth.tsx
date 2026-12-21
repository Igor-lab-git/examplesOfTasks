// tsx
// // Context — общее состояние
// const AuthTabsContext = createContext<{ mode: string; setMode: (m: string) => void } | null>(null);

// // Родитель — даёт Context
// function AuthTabs({ defaultMode, children }: { defaultMode: string; children: ReactNode }) {
//   const [mode, setMode] = useState(defaultMode);
//   return (
//     <AuthTabsContext.Provider value={{ mode, setMode }}>
//       {children}
//     </AuthTabsContext.Provider>
//   );
// }

// // Tab — читает Context, переключает
// function Tab({ mode, children }: { mode: string; children: ReactNode }) {
//   const ctx = useContext(AuthTabsContext);
//   if (!ctx) throw new Error("Tab must be inside AuthTabs");
//   return (
//     <button
//       onClick={() => ctx.setMode(mode)}
//       className={ctx.mode === mode ? "active" : ""}
//     >
//       {children}
//     </button>
//   );
// }

// // Panel — читает Context, показывает только активный
// function Panel({ mode, children }: { mode: string; children: ReactNode }) {
//   const ctx = useContext(AuthTabsContext);
//   if (!ctx) throw new Error("Panel must be inside AuthTabs");
//   if (ctx.mode !== mode) return null;
//   return <div>{children}</div>;
// }

// // Прикрепляем к родителю
// AuthTabs.Tab = Tab;
// AuthTabs.Panel = Panel;
// Как ты используешь
// tsx
// <AuthTabs defaultMode="login">
//   <AuthTabs.Tab mode="login">Вход</AuthTabs.Tab>
//   <AuthTabs.Tab mode="register">Регистрация</AuthTabs.Tab>

//   <AuthTabs.Panel mode="login">
//     <LoginForm onSubmit={...} />
//   </AuthTabs.Panel>
//   <AuthTabs.Panel mode="register">
//     <RegisterForm onSubmit={...} />
//   </AuthTabs.Panel>
// </AuthTabs>


// Compound — для любого UI, где части делят состояние. 
// Примеры: Tabs, Accordion, Dialog, Select, Menu, RadioGroup, AuthTabs.


// Поженить 
// function AuthPage() {
//   const [mode, setMode] = useState<"login" | "register">("login");
//   const { submit, loading, errors } = useAuth();

//   return (
//     <div>
//       {mode === "login" && <LoginForm onSubmit={(fd) => submit("login", Object.fromEntries(fd))} />}
//       {mode === "register" && <RegisterForm onSubmit={(fd) => submit("register", Object.fromEntries(fd))} />}

//       <button onClick={() => setMode("login")}>Войти</button>
//       <button onClick={() => setMode("register")}>Регистрация</button>
//     </div>
//   );
// }