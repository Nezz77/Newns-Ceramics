import type {Metadata} from "next";
import Gallery from "@/components/Gallery";
import Photo from "@/components/Photo";
import ContactBanner from "@/components/ContactBanner";
import {ceramics} from "@/data/ceramics";
export const metadata:Metadata={title:"Houses",description:"Small architectural forms with individual character."};
export default function Houses(){return <><section className="container houses-intro"><div><h1>Houses</h1><p>Small architectural forms with individual character.</p><p className="subtle">Exploring the charm of small spaces through clay, texture and architectural detail.</p></div><Photo src="/images/ceramics/houses.webp" alt="Illustrative group of sculptural ceramic houses" priority/></section><section className="container section gallery-section"><p className="caption preview-notice">Preview catalogue: illustrative photographs and piece descriptions will be replaced with the artist’s confirmed work.</p><div className="houses-gallery"><Gallery pieces={ceramics.filter(p=>p.collection==="houses")} options={["All","Cottages","Townhouses"]}/></div></section><ContactBanner/></>}
