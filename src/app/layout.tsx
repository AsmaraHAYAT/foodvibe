import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "FoodVibe - Taste the Flavor of Life",
  description: "A food journey filled with recipes, taste, and aroma.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-orange-50 text-gray-800">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 shadow-md bg-white">
          <h1 className="text-2xl font-bold text-orange-600">FoodVibe</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-orange-600">Home</Link>
            <Link href="/about" className="hover:text-orange-600">About</Link>
            <Link href="/contact" className="hover:text-orange-600">Contact</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-4 bg-white mt-10 text-sm text-gray-600">
          © 2025 FoodVibe. Taste the Flavor of Life.
        </footer>
      </body>
    </html>
  );
}
