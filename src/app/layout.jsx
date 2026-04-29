import "./globals.css";
import SWRegister from "./sw-register";

export const metadata = {
  title: "Wasla — Egypt's B2B Factory Marketplace",
  description: "Connect directly with verified factories in 10th of Ramadan. No middlemen. Factory prices delivered to your store.",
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
