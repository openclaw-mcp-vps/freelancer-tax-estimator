import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanceTax — Real-time Quarterly Tax Estimates",
  description: "Connects to your bank accounts and calculates estimated quarterly taxes with automatic reminders. Built for independent contractors making $50k+."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="75f838f0-8c3b-4e1a-af28-57d1ce907db4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
