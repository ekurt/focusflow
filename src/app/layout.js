export const metadata = {
  title: "FocusFlow",
  description: "Prioritize what truly matters.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div id="app-root">{children}</div>
      </body>
    </html>
  );
}
