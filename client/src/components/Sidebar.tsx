import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { asset } from "../lib/content";
const routes=["home","news","announcements","archive","history","calendar","galleries","contact"] as const;
export type Route=typeof routes[number];
export function getRoutes(){return routes}
export function Sidebar({route}:{route:Route}){
 const {t}=useTranslation();const [open,setOpen]=useState(false);
 return <aside className="sidebar"><div className="brand-row"><a href="#/" className="brand" onClick={()=>setOpen(false)}><img src={asset("images/logo.png")} alt="Godło LZS"/><span>lzs<span className="accent">.</span>pl<small>KRAJOWE ZRZESZENIE LZS</small></span></a><button type="button" className="mobile-toggle" aria-label="Menu" aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div><div className={"side-content "+(open?"is-open":"")}><p className="side-intro mono">SPORT BLISKO LUDZI.<br/>OD 1946 ROKU.</p><nav id="primary-nav" aria-label={t("menu")}>{routes.map((r,i)=><a key={r} href={r==="home"?"#/":"#/"+r} aria-current={r===route?"page":undefined} onClick={()=>setOpen(false)}><span className="nav-number">{String(i+1).padStart(2,"0")}</span><span>{t(r)}</span>{r===route&&<ArrowUpRight size={15} aria-hidden/>}</a>)}</nav><div className="side-bottom"><p className="mono"><span className="status-dot"/> SPORT / WSPÓLNOTA</p><a className="side-external" href="https://rzadowyprogramklub.pl/" target="_blank" rel="noreferrer">Program KLUB <ArrowUpRight size={15}/></a><a href="https://lzs.pl/" className="mono original">OFICJALNY SERWIS ↗</a></div></div></aside>
}
