import type {Metadata} from "next";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {site} from "@/data/site";
export const metadata:Metadata = {
 title:{default:site.name,template:"%s | Chris Newns Ceramics"},description:site.description,
 ...(process.env.NEXT_PUBLIC_SITE_URL?{metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)}:{}),
 openGraph:{type:"website",title:site.name,description:site.description,images:[{url:"/images/branding/logo.png",width:2172,height:724,alt:site.name}]},
 robots: {index:process.env.SITE_INDEXABLE === "true",follow:process.env.SITE_INDEXABLE === "true"}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip-link" href="#content">Skip to content</a><Header/><main id="content">{children}</main><Footer/></body></html>}
