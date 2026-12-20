'use client'

import { useState } from 'react'

export default function ClientComponent({
  children,
}: {
  children: React.ReactNode
}) {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      {children}
    </>
  )
}



// This pattern works:
// You can pass a Server Component as a child or prop of a
// Client Component.
// import ClientComponent from './client-component'
// import ServerComponent from './server-component'
// // Pages in Next.js are Server Components by default
// export default function Page() {
//   return (
//     <ClientComponent>
//       <ServerComponent />
//     </ClientComponent>
//   )
// }

// Приятно это знать
// Шаблон «поднятия контента» используется для того, чтобы избежать повторного рендеринга вложенного дочернего компонента при повторном рендеринге родительского компонента.
// Вы не ограничены свойством children . Для передачи JSX можно использовать любое свойство.