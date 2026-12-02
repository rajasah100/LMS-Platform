import type { Metadata } from "next";
import Providers from "./providers";
import ClientChrome from "./client-chrome";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.achieverpath.com"),
  title: "AchieverPath | Launch Your Tech Career",
  description:
    "AchieverPath offers expert-led courses in DSA, Machine Learning, Generative AI, Data Science and Cybersecurity with certifications, internships and placement assistance.",
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    url: "https://www.achieverpath.com/",
    siteName: "AchieverPath",
    title: "AchieverPath | Launch Your Tech Career",
    description:
      "AchieverPath offers expert-led courses in DSA, Machine Learning, Generative AI, Data Science and Cybersecurity with certifications, internships and placement assistance.",
    images: ["/favicon.png"],
  },
  twitter: {
    card: "summary",
    title: "AchieverPath | Launch Your Tech Career",
    description:
      "AchieverPath offers expert-led courses in DSA, Machine Learning, Generative AI, Data Science and Cybersecurity with certifications, internships and placement assistance.",
    images: ["/favicon.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AchieverPath",
  url: "https://www.achieverpath.com/",
  logo: "https://www.achieverpath.com/favicon.png",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800;9..40,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Providers>
          <ClientChrome>{children}</ClientChrome>
        </Providers>
      </body>
    </html>
  );
}
