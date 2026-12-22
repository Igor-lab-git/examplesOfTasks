// В React/Next:

// ❌ Плохо — один компонент делает всё:

// tsx
// function UserProfile() {
//   const [user, setUser] = useState(null);
//   useEffect(() => { fetch('/api/user').then(...) }, []);   // запрос
//   const [isOpen, setIsOpen] = useState(false);              // модалка
//   const validate = () => { ... };                           // валидация
//   return <div>...</div>;                                    // рендер
// }
// ✅ Хорошо — разделить:

// tsx
// function useUser() { /* запрос */ }
// function UserProfile() {
//   const user = useUser();
//   return <UserCard user={user} />;
// }
// Правило: хук — логика, компонент — рендер. Один хук — одна задача (useUser, useModal, useForm).