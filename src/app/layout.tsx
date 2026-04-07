import "./globals.css";

export const metadata = {
  title: "Fin AI Behavior Intelligence",
  description: "AI-powered financial behavior and risk intelligence platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}