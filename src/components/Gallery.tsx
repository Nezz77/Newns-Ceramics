"use client";
import {useState} from "react";
import Link from "next/link";
import Photo from "./Photo";
import {Ceramic, collectionNames} from "@/data/ceramics";
export function Piece({piece}:{piece:Ceramic}){return <article className="piece">
<Link className="piece-image" href={"/collections/"+piece.slug}><Photo src={piece.images[0].src} alt={piece.images[0].alt} sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw"/></Link>
<div className="piece-copy"><p className="piece-category">{collectionNames[piece.collection]}</p><h3><Link href={"/collections/"+piece.slug}>{piece.name}</Link></h3><p>{piece.description}</p><Link className="text-link" href={"/collections/"+piece.slug}>View details</Link></div>
</article>}
export default function Gallery({pieces,options=[]}:{pieces:Ceramic[];options?:string[]}){
 const [selected,setSelected]=useState("All");
 const filtered=selected==="All"?pieces:pieces.filter(p=>p.category===selected);
 return <>{options.length>0&&<div className="filter-bar" aria-label="Filter ceramics">{options.map(item=><button key={item} aria-pressed={selected===item} onClick={()=>setSelected(item)} className={selected===item?"selected":""}>{item}</button>)}</div>}
 <p className="sr-only" role="status">{filtered.length} pieces shown</p>
 {filtered.length?<div className="gallery">{filtered.map(piece=><Piece key={piece.slug} piece={piece}/>)}</div>:<div className="empty"><h2>No pieces listed here yet</h2><p>Explore other categories while the catalogue is being prepared.</p><button className="button outline" onClick={()=>setSelected("All")}>Show all pieces</button></div>}</>
}
