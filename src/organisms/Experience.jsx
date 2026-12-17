import {useState} from "react";
import {ME} from "../data/profile";
import {card} from "../atoms/Card";
import {Section} from "../molecules/Section";

function Experience(){
 const [job,setJob]=useState(0);
 const [d,role,co,points]=ME.jobs[job];
 return <Section id="experience" title="Experience"><div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-[16rem_minmax(0,1fr)]">
  <div className="grid grid-cols-2 gap-1 content-start md:grid-cols-1">{ME.jobs.map((j,i)=><button key={j[2]} onClick={()=>setJob(i)} aria-pressed={i==job} className={"border-l-4 px-4 py-3 text-left transition-all "+(i==job?"border-[var(--accent)] bg-[var(--card)]":"border-[var(--line)] text-[var(--mute)]")}><span className="block font-bold">{j[2]}</span><span className="block text-sm">{j[1]}</span><span className="text-xs">{j[0]}</span></button>)}</div>
  <article key={job} className={card+" rise"}><h3 className="text-xl font-bold">{role}</h3><p className="text-sm text-[var(--accent)]">{co}, {d}</p><ul className="mt-4 list-disc space-y-2 pl-5">{points.map(p=><li key={p}>{p}</li>)}</ul></article>
 </div></Section>;
}
export {Experience};
