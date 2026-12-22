// В React/Next:

// ❌ Плохо — Button знает про все типы:

// tsx
// function Button({ type }) {
//   if (type === 'primary') return <button className="primary">...</button>;
//   if (type === 'danger') return <button className="danger">...</button>;
//   if (type === 'ghost') return <button className="ghost">...</button>;
// }
// ✅ Хорошо — расширение через пропсы/композицию:

// tsx
// function Button({ variant, children, ...props }) {
//   return <button className={styles[variant]} {...props}>{children}</button>;
// }
// Правило: компонент не знает про конкретные случаи — он принимает пропсы/слоты/children и расширяется снаружи.