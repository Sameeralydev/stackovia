import "./globals.css";

export const metadata = {
  title: "Stackovia | Custom Coded Web Solutions",
  description:
    "Stackovia builds custom coded websites, web applications, dashboards, ERP systems, CRM systems, and business software using modern technologies.",
  keywords:
    "web development company, Next.js developer, React developer, ERP system, school management system, e-commerce website, dashboard development, custom web app, software company Pakistan, full stack developer",
  icons: {
    icon: "/assets/stackoviaLogo.png",
    apple: "/assets/stackoviaLogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
