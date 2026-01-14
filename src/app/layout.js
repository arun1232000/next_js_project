import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import Navigation from "./component/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Contact App",
  description: "A simple contact app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
           <body className="d-flex flex-column vh-100">
<Navigation></Navigation>
        {/* MAIN CONTENT AREA */}
        <main className="flex-shrink-0 py-5">
          <div className="container">
            {children}
          </div>
        </main>

        {/* FOOTER */}
        <footer className="footer mt-auto py-3 bg-light border-top">
          <div className="container text-center">
            <span className="text-muted">© 2025 ContactPro Inc. All rights reserved.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
