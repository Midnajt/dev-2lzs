import { useEffect, useState } from "react";
export const asset=(path:string)=>import.meta.env.BASE_URL+path;
export type News={id:string;slug:string;title:string;date:string;excerpt?:string;thumb?:string};
export type Event={id:string;title:string;startDate:string;endDate?:string;location?:string;demo?:boolean};
export type DocumentItem={id:string;title:string;url:string;year?:number;publishedAt?:string};
export type Load<T>={status:"loading"}|{status:"error"}|{status:"ready";data:T};
export function useContent<T>(path:string):Load<T>{
 const [state,setState]=useState<Load<T>>({status:"loading"});
 useEffect(()=>{const abort=new AbortController();fetch(asset(path),{signal:abort.signal}).then(r=>{if(!r.ok)throw Error(String(r.status));return r.json() as Promise<T>}).then(data=>{if(!abort.signal.aborted)setState({status:"ready",data})}).catch(()=>{if(!abort.signal.aborted)setState({status:"error"})});return()=>abort.abort()},[path]);return state;
}
export function localIso(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-")}
export function dateLabel(iso:string){return new Intl.DateTimeFormat("pl-PL",{day:"numeric",month:"short",year:"numeric"}).format(new Date(iso+"T12:00:00"))}
export const articleUrl=(n:News)=>"https://lzs.pl/"+n.date.replaceAll("-","/")+"/"+encodeURIComponent(n.slug)+"/";
