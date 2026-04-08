import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'JayChris EDI Blog',
  description: 'Insights on EDI, technology, and software development',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <Link href="/" className="site-title">
              JayChris EDI Blog
            </Link>
            <ul className="nav-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
            </ul>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer>
          <div className="container">
            <p>&copy; {new Date().getFullYear()} JayChris EDI Blog. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
