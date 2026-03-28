import "./home.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Befood",
  description: "Website đặt đồ ăn",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="">
      <body>{children}</body>
    </html>
  );
}