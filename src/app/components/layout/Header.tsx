import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-primary-900/90 backdrop-blur-md">
      <nav>
        <ul className="flex gap-8 justify-end pr-6 py-2 text-xl font-semibold">
          <li>
            <Link
              href="/#about"
              className="hover:underline hover:underline-offset-4 hover:decoration-accent-500"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/#projects"
              className="hover:underline hover:underline-offset-4 hover:decoration-accent-500"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              href="/#contact"
              className="hover:underline hover:underline-offset-4 hover:decoration-accent-500"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
