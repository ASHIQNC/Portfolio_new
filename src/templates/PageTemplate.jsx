import {useRef,useEffect} from "react";
import {Chat} from "../organisms/Chat";
import {Nav} from "../organisms/Nav";

function PageTemplate({children}){
 const ring=useRef(null),bar=useRef(null);
useEffect(()=>{
  const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.08});
  document.querySelectorAll(".reveal").forEach(el=>o.observe(el));
    const move=e=>{const r=ring.current;r.style.opacity=1;r.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;r.classList.toggle("big",!!e.target.closest("a,button"))};
  const hide=()=>{ring.current.style.opacity=0};
  const out=e=>{if(!e.relatedTarget)hide()};
  document.addEventListener("pointerout",out);addEventListener("blur",hide);
  const scroll=()=>{const h=document.documentElement;bar.current.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight||1)})`};
  addEventListener("pointermove",move);addEventListener("scroll",scroll,{passive:true});
  return ()=>{o.disconnect();removeEventListener("pointermove",move);document.removeEventListener("pointerout",out);removeEventListener("blur",hide);removeEventListener("scroll",scroll)};
 },[]);
 return <div id="top"><div ref={bar} className="bar"/><div ref={ring} className="ring"/><Nav/><div className="mx-auto max-w-7xl px-5 md:px-8 pb-24">{children}</div><Chat/></div>;
}
export {PageTemplate};
