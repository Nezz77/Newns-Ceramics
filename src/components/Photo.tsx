import Image from "next/image";
export default function Photo({src,alt,className="",priority=false,sizes="(max-width: 700px) 100vw, 45vw"}:{src:string;alt:string;className?:string;priority?:boolean;sizes?:string}){
return <div className={"photo "+className}><Image src={src} alt={alt} fill sizes={sizes} priority={priority}/></div>
}
