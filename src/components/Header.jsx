import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h1>FocusFlow</h1>

      <nav>
        <Link href="/">Dashboard</Link>
        {" | "}
        <Link href="/tasks">Tasks</Link>
        {" | "}
        <Link href="/matrix">Matrix</Link>
        {" | "}
        <Link href="/focus">Focus</Link>
        {" | "}
        <Link href="/review">Review</Link>
      </nav>
    </header>
  );
}
