import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Container from "./Container";
import { GitBranch, Book, Package } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/70 dark:bg-gray-950/70 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <Container>
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-600">
              ServiceForge Prisma
            </Link>
            <div className="hidden md:flex gap-6">
              <Link href="/" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-300 dark:hover:text-emerald-400 transition-colors flex items-center gap-2">
                Home
              </Link>
              <Link href="/docs" className="text-sm font-medium text-gray-600 hover:text-emerald-600 dark:text-gray-300 dark:hover:text-emerald-400 transition-colors flex items-center gap-2">
                <Book size={16} /> Docs
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.npmjs.com/package/@ranajit-karmakar/serviceforge-prisma" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-emerald-600 dark:text-gray-300 dark:hover:text-emerald-400 transition-colors" title="NPM Package">
              <Package size={20} />
            </a>
            <a href="https://github.com/ranajitKarmakar631/serviceforge-prisma" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors" title="Github">
              <GitBranch size={20} />
            </a>
            <div className="w-px h-6 bg-gray-200 dark:bg-gray-800"></div>
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </nav>
  );
}
