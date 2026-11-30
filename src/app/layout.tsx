import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "../components/SiteChrome";
import { ProductProvider } from "../context/ProductContext";

export const metadata: Metadata = {
  title: "Magic Prints For You - Express Event Catalog",
  description: "Transform your events with our custom large-format prints and express delivery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Dancing+Script:wght@700&family=Cinzel+Decorative:wght@700;900&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans">
        <ProductProvider>
          <SiteChrome>{children}</SiteChrome>
        </ProductProvider>
      </body>
    </html>
  );
}
