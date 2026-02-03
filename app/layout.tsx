import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback App",
  description: "A simple feedback submission app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
        <nav style={{ marginBottom: "2rem" }}>
          <a href="/" style={{ marginRight: "1rem" }}>Home</a>
          <a href="/dashboard">Dashboard</a>
        </nav>
        {children}
      </body>
    </html>
  );
}
