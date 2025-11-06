import "./globals.css";
import Header from "@/components/site/Header";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-ink-900 text-bougie-50 antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
