import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Sans, Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";
import { cn } from "@/lib/utils";
import QueryProvider from "@/components/providers/query-provider";

const outfitHeading = Outfit({subsets:['latin'],variable:'--font-heading'});

const dmSans = DM_Sans({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GithMind — Chat with Your GitHub Codebase",
  description:
    "Index a GitHub repository and ask questions about its code. GithMind uses AI-powered search to find relevant files and explain your codebase.",
  applicationName: "GithMind",
  category: "Developer tools",
  openGraph: {
    title: "GithMind — Chat with Your GitHub Codebase",
    description:
      "Index a GitHub repository and ask questions about its code with AI-powered search.",
    siteName: "GithMind",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "GithMind — Chat with Your GitHub Codebase",
    description:
      "Index a GitHub repository and ask questions about its code with AI-powered search.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children, }: Readonly<{children: React.ReactNode}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", dmSans.variable, outfitHeading.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
         <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
           </QueryProvider>
        </body>
    </html>
  );
}
