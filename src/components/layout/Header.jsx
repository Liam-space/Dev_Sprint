import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          DevSprint
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/sprints">Sprints</Link>
          <Link href="/auth/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}
