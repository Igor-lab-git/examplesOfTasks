// L — Liskov Substitution (Подстановка Барбары Лисков)
// Что значит: если заменить компонент на его вариант — всё должно работать так же.

// Как понять: если ты передаёшь <PrimaryButton> туда, где жд <Button> — должно работать без сюрпризов.

// Как отличить: если вариант компонента ломает ожидания (например, не вызывает onClick, не показывает loading) — L нарушен.

// В React/Next:

// ❌ Плохо — IconButton игнорирует disabled:

// tsx
// function IconButton({ onClick, icon }) {
//   return <button onClick={onClick}><Icon name={icon} /></button>;   // disabled забыт
// }
// Ты передаёшь disabled — оно не работает. L нарушен.

// ✅ Хорошо — все варианты поддерживают общий контракт:

// tsx
// function IconButton({ onClick, disabled, icon }) {
//   return (
//     <button onClick={onClick} disabled={disabled}>
//       <Icon name={icon} />
//     </button>
//   );
// }
// Правило: если делаешь вариант компонента — поддерживай все пропсы оригинала (onClick, disabled, aria-*).