import "@/styles/globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "FocusFlow",
  description: "Prioritize what truly matters.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Header />

        <main className="max-w-5xl mx-auto px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
