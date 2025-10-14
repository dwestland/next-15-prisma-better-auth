import Link from 'next/link'

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">next-15-prisma-better-auth</h1>
        <p>
          Using Next.js 15, Prisma 6, Postgres,Better Auth 1, Tailwind CSS 4 and
          Resend
        </p>
        <Link href="/message">Send a Message</Link>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        &copy; {new Date().getFullYear()} next-15-prisma-better-auth
      </footer>
    </div>
  )
}
