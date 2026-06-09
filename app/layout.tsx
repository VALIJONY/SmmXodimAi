// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "SMM AI Studio",
  description: "Sun'iy intellekt asosida SMM video generatori",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="antialiased bg-[#07060E]">
        {children}
      </body>
    </html>
  );
}