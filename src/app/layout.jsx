import "./globals.css";
import SWRegister from "./sw-register";

export const metadata = {
  title: "Wesal",
  description: "B2B wholesale marketplace for Egyptian factories and retailers",
  manifest: "/manifest.webmanifest"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SWRegister />
        {children}
      </body>
    </html>
  );
}
