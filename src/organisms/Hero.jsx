import {ME} from "../data/profile";

const Hero=()=><header className="grid items-center gap-6 py-8 md:py-12 md:grid-cols-[minmax(0,1fr)_22rem]"><div>
 <h1 aria-label={ME.name} className="text-5xl sm:text-7xl md:text-7xl font-bold tracking-tight leading-none">{["Ashiq","Rahman N C"].map((w,i)=><span key={w} aria-hidden="true" className="block">{[...w].map((c,j)=><span key={j} className="letter whitespace-pre" style={{animationDelay:(i*5+j)*.06+"s"}}>{c}</span>)}</span>)}</h1>
 <p className="mt-5 text-xl font-medium text-[var(--accent)]">{ME.role}</p>
 <p className="mt-3 max-w-xl text-lg text-[var(--mute)]">{ME.intro}</p>
 <div className="mt-6 flex flex-wrap gap-3"><a href="#experience" className="rounded-lg bg-[var(--accent)] px-6 py-3 font-medium text-[var(--on)]">View my experience</a><a href="https://github.com/ASHIQNC" target="_blank" rel="noreferrer" className="rounded-lg border border-[var(--line)] px-6 py-3">GitHub</a><a href="https://www.linkedin.com/in/ashiqrahman07" target="_blank" rel="noreferrer" className="rounded-lg border border-[var(--line)] px-6 py-3">LinkedIn</a></div>
 </div>
 <img src={ME.photo} alt={ME.name} className="rise mx-auto aspect-[4/5] w-64 md:w-full rounded-t-full rounded-b-2xl border-2 border-[var(--accent)] object-cover"/>
</header>;
export {Hero};
