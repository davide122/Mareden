import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarEden B&B Porto Empedocle | Suite e Camere vicino Scala dei Turchi",
  description:
    "MarEden B&B a Porto Empedocle: suite con terrazza, camere con balcone e vista mare, atmosfera rilassante e design contemporaneo a pochi minuti dalla Scala dei Turchi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
