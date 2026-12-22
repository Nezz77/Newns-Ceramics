"use client";
import Image from "next/image";
import {useState} from "react";
export default function Photo({src,alt,className="",priority=false,sizes="(max-width: 700px) 100vw, 45vw"}:{src:string;alt:string;className?:string;priority?:boolean;sizes?:string}){
 const [failed,setFailed]=useState(false);
 return <div className={"photo "+className}>{!failed&&src?<Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={()=>setFailed(true)}/>:<div className="photo-fallback" role="img" aria-label={alt+" — photograph unavailable"}>Photograph unavailable</div>}</div>
}
