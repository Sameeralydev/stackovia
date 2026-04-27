import "./globals.css";

export const metadata = {
  title: "StackSphere | Modern Web Development Company",
  description:
    "StackSphere builds custom websites, dashboards, ERP systems, school management systems, e-commerce web apps, and full-stack digital solutions.",
  keywords:
    "web development company, Next.js developer, React developer, ERP system, school management system, e-commerce website, dashboard development, custom web app, software company Pakistan, full stack developer",
  icons: {
    icon: "/assets/stackspherelogo.png",
    apple: "/assets/stackspherelogo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
