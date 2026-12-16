import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Sidebar, getRoutes, type Route } from "./components/Sidebar";
import { Home } from "./components/Home";
import { Archive, Calendar, NewsList, History, Galleries } from "./components/Views";
const routes=getRoutes();
function routeFromHash():Route{const value=window.location.hash.replace(/^#\/?/,"").split("/")[0];return routes.find(r=>r===value)||"home"}
export default function App(){const {t}=useTranslation();const [route,setRoute]=useState(routeFromHash);
useEffect(()=>{const change=()=>{setRoute(routeFromHash());window.scrollTo(0,0)};window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[]);
useEffect(()=>{document.title=(route==="home"?"Sport. Ludzie. Wspólnota.":t(route))+" | LZS"},[route,t]);
return <MotionConfig reducedMotion="user"><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById("main")?.focus()}}>{t("skip")}</a><Sidebar route={route}/><div className="shell"><main id="main" tabIndex={-1}>{route==="home"?<Home/>:<div className="inner-view"><p className="eyebrow"><span/> LZS / {String(routes.indexOf(route)+1).padStart(2,"0")}</p><h1>{t(route)}</h1>{route==="news"?<NewsList/>:route==="announcements"?<Archive key="announcements" announcements/>:route==="archive"?<Archive key="archive"/>:route==="calendar"?<Calendar/>:route==="history"?<History/>:route==="galleries"?<Galleries/>:<><p>Krajowe Zrzeszenie LZS</p><p><a href="mailto:lzs@lzs.pl">lzs@lzs.pl</a></p><p><a href="https://lzs.pl/">Dane kontaktowe w oficjalnym serwisie <ArrowUpRight size={15}/></a></p></>}</div>}</main><footer><div><strong>lzs<span className="accent">.</span>pl</strong><p>Krajowe Zrzeszenie LZS</p></div><p>Wersja demonstracyjna · nie jest oficjalnym serwisem.</p><a href="https://lzs.pl/">lzs.pl <ArrowUpRight size={16}/></a></footer></div></MotionConfig>}
