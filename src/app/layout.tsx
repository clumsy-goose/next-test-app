import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Test App - EdgeOne Pages",
  description: "A comprehensive Next.js test application for EdgeOne Pages E2E testing.",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/ssr/", label: "SSR" },
  { href: "/ssg/", label: "SSG" },
  { href: "/isr/", label: "ISR" },
  { href: "/streaming/", label: "Streaming" },
  { href: "/posts/1/", label: "Posts" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <main>{children}</main>
        <footer>
          <p>Powered by Next.js and EdgeOne Pages</p>
        </footer>
      </body>
    </html>
  );
}
