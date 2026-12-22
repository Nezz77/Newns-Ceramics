import type {MetadataRoute} from "next";
import {ceramics} from "@/data/ceramics";
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL;if(!base)return [];return ["/","/utilitarian-ware","/houses","/about","/contact","/privacy",...ceramics.map(p=>"/collections/"+p.slug)].map(path=>({url:new URL(path,base).toString()}))}
