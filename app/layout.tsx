import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin Dashboard",
  description: "Admin Dashboard with Next.js 15 + TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-[var(--color-background)] text-[var(--color-foreground)]">
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="bg-white dark:bg-gray-900 shadow p-4">
            <h1 className="text-xl font-bold text-[var(--color-foreground)]">
              Admin Dashboard
            </h1>
          </header>

          {/* Main content */}
          <main className="flex-1 p-6">{children}</main>

          {/* Footer */}
          <footer className="bg-white dark:bg-gray-900 shadow p-4 text-center text-sm text-gray-500">
            © 2025 Admin Dashboard
          </footer>
        </div>
      </body>
    </html>
  );
}
