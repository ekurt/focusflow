import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h1>FocusFlow</h1>

      <nav className="flex gap-4">
        <a href="/dashboard">Dashboard</a>
        <a href="/tasks">Tasks</a>
        <a href="/matrix">Matrix</a>
        <a href="/focus">Focus</a>
        <a href="/review">Review</a>
      </nav>
    </header>
  );
}
