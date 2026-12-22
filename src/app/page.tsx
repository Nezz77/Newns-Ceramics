import WheelFilm from "@/components/WheelFilm";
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
<section className="container section collections"><div className="section-header"><h2>Explore the Collections</h2></div>
<div className="collection-grid">
 <article><Link href="/utilitarian-ware" className="collection-image"><Photo src="/studio/IMG_3359.webp" alt="Glazed cup and saucer" priority/></Link><div className="collection-copy"><h3><Link href="/utilitarian-ware">Utilitarian Ware</Link></h3><p>Thoughtfully crafted ceramics that bring character, warmth and individuality to everyday rituals.</p><Link className="text-link" href="/utilitarian-ware">Explore Collection</Link></div></article>
 <article><Link href="/houses" className="collection-image"><Photo src="/studio/IMG_2923.webp" alt="Ceramic house with a recessed doorway" priority/></Link><div className="collection-copy"><h3><Link href="/houses">Houses</Link></h3><p>Distinctive ceramic houses exploring architectural forms, texture, imagination and the charm of small spaces.</p><Link className="text-link" href="/houses">Explore Collection</Link></div></article>
</div></section>
<section className="studio-section"><div className="container studio-grid"><WheelFilm/><div><p className="piece-category">Studio timelapse · 29 seconds</p><h2>At the wheel</h2><p>Watch Chris centre the clay, open the form and draw up the walls as the wheel turns.</p><div className="artist-links">
  <Link href="/about" className="text-link">Read Chris Newns’ artist biography</Link>
  <a href="#featured" className="text-link">See examples of his work</a>
 </div></div></div></section>
<section id="featured" className="container section"><div className="section-header"><h2>Featured Ceramics</h2></div><Gallery pieces={ceramics.filter(p=>p.featured)}/></section>
<ContactBanner/>
</>}
