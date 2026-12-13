import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blend — Single Source of Truth CRM",
  description: "Specialty Coffee & Structured Social Hub CRM",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-[#FAF6F0] text-[#2A1D15] antialiased">
        {children}
      </body>
    </html>
  );
}
