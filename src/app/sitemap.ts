import {siteUrl} from "@/data/site";
import type {MetadataRoute} from "next";
import {ceramics} from "@/data/ceramics";
export default function sitemap():MetadataRoute.Sitemap{const base=siteUrl;if(!base)return [];return ["/","/utilitarian-ware","/houses","/about","/contact","/privacy",...ceramics.map(p=>"/collections/"+p.slug)].map(path=>({url:new URL(path,base).toString()}))}
