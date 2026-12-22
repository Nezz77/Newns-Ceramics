"use client";
import PageControls from "./PageControls";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {navigation} from "@/data/site";
export default function Header(){
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  useEffect(()=>{const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};document.addEventListener("keydown",onKey);return()=>document.removeEventListener("keydown",onKey)},[]);
  return <header className="site-header"><div className="header-inner">
    <Link className="header-logo" href="/" aria-label="Chris Newns Ceramics home" onClick={()=>setOpen(false)}><Image src="/images/branding/logo.png" alt="Chris Newns Ceramics" width={2172} height={724} priority /></Link>
    <button className="menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="site-nav" onClick={()=>setOpen(!open)}><span/><span/><span/></button>
    <nav id="site-nav" aria-label="Main navigation" className={open?"main-nav open":"main-nav"}>
      {navigation.map(item=><Link key={item.href} href={item.href} className={pathname===item.href?"active":""} aria-current={pathname===item.href?"page":undefined} onClick={()=>setOpen(false)}>{item.label}</Link>)}
    </nav>
    <PageControls/>
  </div></header>
}
