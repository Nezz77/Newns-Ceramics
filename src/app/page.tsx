import Image from "next/image";
import Link from "next/link";
import Photo from "@/components/Photo";
import Gallery from "@/components/Gallery";
import ContactBanner from "@/components/ContactBanner";
import {ceramics} from "@/data/ceramics";
export default function Home(){return <>
<section className="hero patterned"><div className="container hero-content">
 <Image className="hero-logo" src="/images/branding/logo.png" alt="Chris Newns Ceramics" width={2172} height={724} priority/>
 <h1>Crafted by Hand.<br/>Inspired by Clay.</h1>
 <p>Discover a collection of handcrafted ceramics that brings together everyday functionality, artistic expression and the individual character of clay.</p>
 <div className="button-row"><Link className="button primary" href="/utilitarian-ware">Explore Utilitarian Ware</Link><Link className="button outline" href="/houses">Discover Houses</Link></div>
</div></section>
<section className="container section collections"><div className="section-header"><h2>Explore the Collections</h2><p>Two ways to discover the expressive possibilities of clay.</p></div>
<div className="collection-grid">
 <article><Link href="/utilitarian-ware" className="collection-image"><Photo src="/images/ceramics/ware.webp" alt="Illustrative collection of bowls, mugs and a pitcher" priority/></Link><div className="collection-copy"><h3><Link href="/utilitarian-ware">Utilitarian Ware</Link></h3><p>Thoughtfully crafted ceramics that bring character, warmth and individuality to everyday rituals.</p><Link className="text-link" href="/utilitarian-ware">Explore Collection</Link></div></article>
 <article><Link href="/houses" className="collection-image"><Photo src="/images/ceramics/houses.webp" alt="Illustrative group of handmade ceramic houses" priority/></Link><div className="collection-copy"><h3><Link href="/houses">Houses</Link></h3><p>Distinctive ceramic houses exploring architectural forms, texture, imagination and the charm of small spaces.</p><Link className="text-link" href="/houses">Explore Collection</Link></div></article>
</div><p className="caption image-disclaimer">Illustrative photography for the website preview; not photographs of Chris Newns’ work.</p></section>
<section className="studio-section"><div className="container studio-grid"><Photo src="/images/ceramics/studio.webp" alt="Illustrative photograph of hands working clay on a pottery wheel"/><div><h2>The Art of Working with Clay</h2><p>Chris Newns Ceramics explores the relationship between form, texture and function. From everyday vessels to sculptural houses, each collection celebrates the expressive possibilities of clay and the distinctive character of handmade objects.</p><Link href="/about" className="text-link">Meet the Artist</Link></div></div></section>
<section className="container section"><div className="section-header"><h2>Featured Ceramics</h2><p>Illustrative pieces to be replaced with the artist’s own collection before launch.</p></div><Gallery pieces={ceramics.filter(p=>p.featured)}/></section>
<ContactBanner/>
</>}
