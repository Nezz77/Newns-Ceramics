import Link from "next/link";
import Image from "next/image";
import {navigation,site} from "@/data/site";
export default function Footer(){return <footer className="footer"><div className="container footer-grid">
<div><Image src="/images/branding/logo.png" className="footer-logo" alt="Chris Newns Ceramics" width={2172} height={724}/><p>Handcrafted ceramics exploring form, texture and function.</p></div>
<div><h2>Explore</h2>{navigation.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
<div><h2>Get in touch</h2><Link href="/contact">Send an enquiry</Link>{site.email&&<a href={"mailto:"+site.email}>{site.email}</a>}{site.phone&&<a href={"tel:"+site.phone}>{site.phone}</a>}{site.studio&&<p>{site.studio}</p>}{site.instagram&&<a href={site.instagram}>Instagram</a>}{site.facebook&&<a href={site.facebook}>Facebook</a>}</div>
</div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Chris Newns Ceramics</span><Link href="/privacy">Privacy Policy</Link></div></footer>}
