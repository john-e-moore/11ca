import "@/styles/globals.css";
import { Navbar } from "@/components/Navbar";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: {
    default: "11 Chair Avenue | Custom Chair Upholstery",
    template: "%s | 11 Chair Avenue",
  },
  description: "Explore custom chair upholstery by Kristen of 11 Chair Avenue.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="shell">© {new Date().getFullYear()} 11 Chair Avenue</div>
        </footer>
      </body>
    </html>
  );
}
