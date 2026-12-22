import {siteUrl} from "@/data/site";
import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",...(process.env.SITE_INDEXABLE==="true"?{allow:"/"}:{disallow:"/"})},...(siteUrl?{sitemap:new URL("/sitemap.xml",siteUrl).toString()}:{})}}
