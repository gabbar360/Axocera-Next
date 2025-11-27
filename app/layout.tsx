import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/components/providers/query-provider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AIXO Cera - Premium Bathware Excellence Since 2016",
  description: "AIXO Cera transforms bathrooms into sanctuaries of comfort and sophistication. Experience premium collections crafted for those who appreciate excellence.",
  keywords: "bathware, toilets, basins, bathtubs, premium bathroom, sanitaryware, AIXO Cera",
  authors: [{ name: "AIXO Cera" }],
  openGraph: {
    title: "AIXO Cera - Premium Bathware Excellence",
    description: "Transform your bathroom into a sanctuary of comfort and sophistication with AIXO Cera's premium collections.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}