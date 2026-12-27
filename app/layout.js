import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileTabBar from "@/components/MobileTabBar";
import CartDrawer from "@/components/CartDrawer";
import Toast from "@/components/Toast";
import { StoreProvider } from "@/components/StoreProvider";

export const metadata = {
  title: {
    default: "موبایلی شو | لوازم جانبی اصل گوشی",
    template: "%s | موبایلی شو",
  },
  description:
    "خرید قاب، شارژر، کابل، پاوربانک، هندزفری و ساعت هوشمند اصل با گارانتی و ارسال سریع.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
      </head>
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileTabBar />
          <CartDrawer />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
