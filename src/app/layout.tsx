import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "../components/SiteChrome";
import { ProductProvider } from "../context/ProductContext";
import { Analytics } from "@vercel/analytics/next";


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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Magic Prints For You",
              url: "https://magicprintsforyou.net",
              email: "info@magicprintsforyou.com",
              telephone: "+1-817-941-5183",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1600 Industrial Ct",
                addressLocality: "Arlington",
                addressRegion: "TX",
                postalCode: "76011",
                addressCountry: "US",
              },
              geo: { "@type": "GeoCoordinates", latitude: 32.7357, longitude: -97.1081 },
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
              ],
              areaServed: ["Arlington", "Dallas", "Fort Worth", "DFW"],
            }),
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col font-sans">
        <ProductProvider>
          <SiteChrome>{children}</SiteChrome>
        </ProductProvider>
        <Analytics />
      </body>
    </html>
  );
}
