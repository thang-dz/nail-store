import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "L'Éclat Nail Spa | Dịch Vụ Làm Móng Cao Cấp & Thư Giãn",
  description: "Trải nghiệm dịch vụ làm móng 5 sao tại L'Éclat Nail Spa. Chuyên manicure, pedicure, sơn gel nghệ thuật và chăm sóc móng chuyên nghiệp.",
  openGraph: {
    title: "L'Éclat Nail Spa | Dịch Vụ Làm Móng Cao Cấp",
    description: "Không gian thư giãn tuyệt đối cùng dịch vụ chăm sóc móng chuyên nghiệp.",
    url: "https://leclatnailspa.vn",
    siteName: "L'Éclat Nail Spa",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "L'Éclat Nail Spa | Dịch Vụ Làm Móng Cao Cấp",
    description: "Trải nghiệm chăm sóc móng 5 sao.",
  },
  alternates: {
    canonical: "https://leclatnailspa.vn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="light">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${plusJakartaSans.variable} bg-background text-on-surface font-body-md overflow-x-hidden antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NailSalon",
              "name": "L'Éclat Nail Spa",
              "image": "https://leclatnailspa.vn/og-image.jpg",
              "@id": "https://leclatnailspa.vn",
              "url": "https://leclatnailspa.vn",
              "telephone": "+84123456789",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Đường ABC",
                "addressLocality": "Quận 1",
                "addressRegion": "Hồ Chí Minh",
                "postalCode": "70000",
                "addressCountry": "VN"
              },
              "priceRange": "$$",
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "09:00",
                  "closes": "21:00"
                }
              ]
            })
          }}
        />
        <Header />
        {children}
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
