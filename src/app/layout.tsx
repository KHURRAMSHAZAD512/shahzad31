import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Colorful Portfolio",
  description: "A portfolio with green & purple theme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="bg-gradient-to-r from-green-500 to-purple-500 text-white p-4 flex gap-6 justify-center shadow-md">
          <Link href="/" className="hover:text-yellow-200 font-semibold">Home</Link>
          <Link href="/about" className="hover:text-yellow-200 font-semibold">About</Link>
          <Link href="/contact" className="hover:text-yellow-200 font-semibold">Contact</Link>
        </nav>

        {/* Page Content */}
        <main className="p-10 max-w-3xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
