"use client";
import {useRef,useState} from "react";
import Photo from "./Photo";
export default function Lightbox({images}:{images:{src:string;alt:string}[]}){
 const [active,setActive]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 const move=(step:number)=>setActive(i=>(i+step+images.length)%images.length);
 return <div className="detail-media">
 <button className="image-button" onClick={()=>dialog.current?.showModal()} aria-label="View enlarged ceramic photograph"><Photo src={images[active].src} alt={images[active].alt} priority/></button>
 {images.length>1&&<div className="thumbnail-row">{images.map((image,index)=><button key={image.src} className={active===index?"active":""} onClick={()=>setActive(index)} aria-label={"Show image "+(index+1)}><Photo src={image.src} alt={image.alt}/></button>)}</div>}
 <p className="caption">Select the photograph to view it at a larger size.</p>
 <dialog ref={dialog} aria-label="Enlarged ceramic photograph" className="lightbox" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}} onKeyDown={e=>{if(e.key==="ArrowLeft")move(-1);if(e.key==="ArrowRight")move(1)}}><div className="lightbox-inner"><button className="close-lightbox" onClick={()=>dialog.current?.close()} autoFocus>Close ×</button><Photo src={images[active].src} alt={images[active].alt} sizes="85vw"/>{images.length>1&&<div className="lightbox-controls"><button onClick={()=>move(-1)}>Previous</button><span>{active+1} of {images.length}</span><button onClick={()=>move(1)}>Next</button></div>}</div></dialog>
 </div>
}
