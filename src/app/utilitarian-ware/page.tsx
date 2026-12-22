import type {Metadata} from "next";
import Gallery from "@/components/Gallery";
import ContactBanner from "@/components/ContactBanner";
import {ceramics,filters} from "@/data/ceramics";
export const metadata:Metadata={title:"Utilitarian Ware",description:"Handcrafted ceramics for the beauty of everyday living."};
export default function Ware(){return <><section className="page-heading patterned"><div className="container"><h1>Utilitarian Ware</h1><p>Handcrafted ceramics for the beauty of everyday living.</p></div></section><section className="container section gallery-section"><p className="caption preview-notice">Preview catalogue: illustrative photographs and piece descriptions will be replaced with the artist’s confirmed work.</p><Gallery pieces={ceramics.filter(p=>p.collection==="utilitarian-ware")} options={filters}/></section><ContactBanner/></>}
