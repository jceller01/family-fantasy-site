"use client";
import { useMemo, useState } from "react";
import { games } from "./schedule-data";

type Game = {date:string;away:string;home:string;time:string;tv:string};
type Player = {name:string;school:string;owner:string};
const players: Player[] = [
  {
    "name": "Quentin Coleman",
    "school": "Illinois",
    "owner": "Andrew"
  },
  {
    "name": "Nolan Winter",
    "school": "Wisconsin",
    "owner": "Andrew"
  },
  {
    "name": "Jacob Cofie",
    "school": "USC",
    "owner": "Andrew"
  },
  {
    "name": "John Mobley",
    "school": "Ohio State",
    "owner": "Andrew"
  },
  {
    "name": "Pharrel Payne",
    "school": "Maryland",
    "owner": "Andrew"
  },
  {
    "name": "Josh Reed",
    "school": "Penn State",
    "owner": "Andrew"
  },
  {
    "name": "Cale Jacobsen",
    "school": "Nebraska",
    "owner": "Andrew"
  },
  {
    "name": "Roddy Gayle",
    "school": "Michigan",
    "owner": "Andrew"
  },
  {
    "name": "Jordan Scott",
    "school": "Michigan State",
    "owner": "Caleb"
  },
  {
    "name": "Aiden Sherrell",
    "school": "Indiana",
    "owner": "Caleb"
  },
  {
    "name": "Rodney Rice",
    "school": "USC",
    "owner": "Caleb"
  },
  {
    "name": "Amare Bynum",
    "school": "Ohio State",
    "owner": "Caleb"
  },
  {
    "name": "Markus Burton",
    "school": "Indiana",
    "owner": "Caleb"
  },
  {
    "name": "Stefan Vaaks",
    "school": "Illinois",
    "owner": "Caleb"
  },
  {
    "name": "Tyrone Riley",
    "school": "Oregon",
    "owner": "Caleb"
  },
  {
    "name": "Lathan Sommerville",
    "school": "Washington",
    "owner": "Caleb"
  },
  {
    "name": "Darius Ratliff",
    "school": "USC",
    "owner": "Elijah"
  },
  {
    "name": "Elliot Cadeau",
    "school": "Michigan",
    "owner": "Elijah"
  },
  {
    "name": "Christian Gurdak",
    "school": "Rutgers",
    "owner": "Elijah"
  },
  {
    "name": "LeJuan Watts",
    "school": "Washington",
    "owner": "Elijah"
  },
  {
    "name": "Damon Wilkinson",
    "school": "Nebraska",
    "owner": "Elijah"
  },
  {
    "name": "DJ Wagner",
    "school": "Maryland",
    "owner": "Elijah"
  },
  {
    "name": "Brant Byers",
    "school": "Penn State",
    "owner": "Elijah"
  },
  {
    "name": "Jack Karasinski",
    "school": "Northwestern",
    "owner": "Elijah"
  },
  {
    "name": "Jeremy Fears",
    "school": "Michigan State",
    "owner": "Ephraim"
  },
  {
    "name": "Trevin Jirak",
    "school": "Iowa",
    "owner": "Ephraim"
  },
  {
    "name": "Alijah Arenas",
    "school": "USC",
    "owner": "Ephraim"
  },
  {
    "name": "Braden Frager",
    "school": "Nebraska",
    "owner": "Ephraim"
  },
  {
    "name": "Jaylen Crocker-Johnson",
    "school": "Minnesota",
    "owner": "Ephraim"
  },
  {
    "name": "Xavier Booker",
    "school": "UCLA",
    "owner": "Ephraim"
  },
  {
    "name": "David Mirkovic",
    "school": "Illinois",
    "owner": "Ephraim"
  },
  {
    "name": "Antione West",
    "school": "Purdue",
    "owner": "Ephraim"
  },
  {
    "name": "Isaac Asuma",
    "school": "Minnesota",
    "owner": "Hannah"
  },
  {
    "name": "Nikola Kusturica",
    "school": "UCLA",
    "owner": "Hannah"
  },
  {
    "name": "Ethan Brown",
    "school": "Illinois",
    "owner": "Hannah"
  },
  {
    "name": "Owen Foxwell",
    "school": "Wisconsin",
    "owner": "Hannah"
  },
  {
    "name": "Jaylen Petty",
    "school": "UCLA",
    "owner": "Hannah"
  },
  {
    "name": "Lino Mark",
    "school": "Rutgers",
    "owner": "Hannah"
  },
  {
    "name": "Andrija Jelavic",
    "school": "Ohio State",
    "owner": "Hannah"
  },
  {
    "name": "Austin Rapp",
    "school": "Wisconsin",
    "owner": "Hannah"
  },
  {
    "name": "Pryce Sandfort",
    "school": "Nebraska",
    "owner": "Howard"
  },
  {
    "name": "Jake West",
    "school": "Northwestern",
    "owner": "Howard"
  },
  {
    "name": "J.P. Estrella",
    "school": "Michigan",
    "owner": "Howard"
  },
  {
    "name": "Malique Ewin",
    "school": "Oregon",
    "owner": "Howard"
  },
  {
    "name": "Isaia Howard",
    "school": "Iowa",
    "owner": "Howard"
  },
  {
    "name": "Tayshawn Comer",
    "school": "Washington",
    "owner": "Howard"
  },
  {
    "name": "Cooper Koch",
    "school": "Iowa",
    "owner": "Howard"
  },
  {
    "name": "Bobby Durkin",
    "school": "Minnesota",
    "owner": "Howard"
  },
  {
    "name": "Kyan Evans",
    "school": "Minnesota",
    "owner": "Jonathan"
  },
  {
    "name": "Ivan Juric",
    "school": "Penn State",
    "owner": "Jonathan"
  },
  {
    "name": "Nikola Dzepina",
    "school": "Washington",
    "owner": "Jonathan"
  },
  {
    "name": "Trent Perry",
    "school": "UCLA",
    "owner": "Jonathan"
  },
  {
    "name": "Justin Pippen",
    "school": "Ohio State",
    "owner": "Jonathan"
  },
  {
    "name": "Angelo Ciaravino",
    "school": "Northwestern",
    "owner": "Jonathan"
  },
  {
    "name": "Trey McKenney",
    "school": "Michigan",
    "owner": "Jonathan"
  },
  {
    "name": "Okku Federiko",
    "school": "Northwestern",
    "owner": "Jonathan"
  },
  {
    "name": "Daniel Jacobsen",
    "school": "Purdue",
    "owner": "Samuel"
  },
  {
    "name": "Tomislav Ivisic",
    "school": "Illinois",
    "owner": "Samuel"
  },
  {
    "name": "Adonis Ratliff",
    "school": "USC",
    "owner": "Samuel"
  },
  {
    "name": "Joe Philon",
    "school": "UCLA",
    "owner": "Samuel"
  },
  {
    "name": "Eric Dailey",
    "school": "UCLA",
    "owner": "Samuel"
  },
  {
    "name": "Cam Ward",
    "school": "Michigan State",
    "owner": "Samuel"
  },
  {
    "name": "Taylor Bol Bowen",
    "school": "Oregon",
    "owner": "Samuel"
  },
  {
    "name": "C.J. Cox",
    "school": "Purdue",
    "owner": "Samuel"
  },
  {
    "name": "Moustapha Thiam",
    "school": "Michigan",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Andrej Stojakovic",
    "school": "Illinois",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Ryan Beasley",
    "school": "Washington",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Coen Carr",
    "school": "Michigan State",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Roko Prkacin",
    "school": "Penn State",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Fred Payne",
    "school": "Oregon",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Samet Yigitoglu",
    "school": "Indiana",
    "owner": "Sarah/Lovelyn"
  },
  {
    "name": "Eian Elmer",
    "school": "Wisconsin",
    "owner": "Sarah/Lovelyn"
  }
];
const allGames: Game[] = games;
const teams = ["All Teams",...Array.from(new Set(allGames.flatMap(g=>[g.away,g.home]))).sort()];
const months = [{id:"all",name:"All Months"},{id:"2026-12",name:"December"},{id:"2027-01",name:"January"},{id:"2027-02",name:"February"},{id:"2027-03",name:"March"}];
const networks = ["All Networks",...Array.from(new Set(allGames.map(g=>g.tv))).sort()];
const dateLabel=(date:string)=>new Date(date+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
export default function Schedule(){
 const [team,setTeam]=useState("All Teams"),[month,setMonth]=useState("all"),[network,setNetwork]=useState("All Networks"),[query,setQuery]=useState(""),[selected,setSelected]=useState<Game|null>(null);
 const filtered=useMemo(()=>allGames.filter(g=>(team==="All Teams"||g.away===team||g.home===team)&&(month==="all"||g.date.startsWith(month))&&(network==="All Networks"||g.tv===network)&&(`${g.away} ${g.home}`.toLowerCase().includes(query.trim().toLowerCase()))),[team,month,network,query]);
 const grouped=filtered.reduce<Record<string,Game[]>>((acc,g)=>{(acc[g.date]??=[]).push(g);return acc;},{});
 const roster=(school:string)=>players.filter(p=>p.school===school).sort((a,b)=>a.name.localeCompare(b.name));
 return <main className="min-h-screen bg-slate-950 text-white px-4 py-8 sm:px-8"><div className="mx-auto max-w-6xl">
  <a href="/" className="text-sky-300 underline">← Homepage</a>
  <h1 className="mt-5 text-3xl sm:text-4xl font-bold">2027 Big Ten Basketball Schedule</h1>
  <p className="mt-2 text-slate-300">Men's regular-season conference games • All times Eastern • Click any matchup to see your league's drafted players</p>
  <div className="mt-6 grid gap-4 rounded-xl bg-slate-800 p-4 sm:grid-cols-2 lg:grid-cols-4">
   <label className="text-sm font-semibold">Team<select className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={team} onChange={e=>setTeam(e.target.value)}>{teams.map(t=><option key={t}>{t}</option>)}</select></label>
   <label className="text-sm font-semibold">Month<select className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={month} onChange={e=>setMonth(e.target.value)}>{months.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
   <label className="text-sm font-semibold">TV network<select className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={network} onChange={e=>setNetwork(e.target.value)}>{networks.map(n=><option key={n}>{n}</option>)}</select></label>
   <label className="text-sm font-semibold">Find matchup<input className="mt-2 w-full rounded bg-white p-3 text-slate-900" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Purdue"/></label>
  </div>
  <div className="mt-4 flex items-center justify-between gap-3"><p aria-live="polite" className="text-slate-300">{filtered.length} games shown</p><button type="button" className="rounded border border-slate-500 px-4 py-2" onClick={()=>{setTeam("All Teams");setMonth("all");setNetwork("All Networks");setQuery("");}}>Clear filters</button></div>
  {Object.entries(grouped).map(([date,items])=><section key={date} className="mt-7 overflow-hidden rounded-xl border border-slate-700"><h2 className="bg-slate-800 px-4 py-3 text-lg font-bold text-yellow-300">{dateLabel(date)}</h2><div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left"><thead className="bg-slate-900 text-slate-300"><tr><th className="p-3">Matchup</th><th className="p-3">Time (ET)</th><th className="p-3">TV / Streaming</th></tr></thead><tbody>{items.map(g=><tr key={g.away+g.home} className="border-t border-slate-700 even:bg-slate-900"><td className="p-3"><button type="button" className="text-left font-semibold text-sky-300 underline hover:text-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300" onClick={()=>setSelected(g)}>{g.away} at {g.home} ({roster(g.away).length+roster(g.home).length} players)</button></td><td className="p-3 whitespace-nowrap">{g.time}</td><td className="p-3">{g.tv}</td></tr>)}</tbody></table></div></section>)}
  {filtered.length===0&&<p className="mt-8">No games match your filters.</p>}
  <p className="mt-8 text-sm text-slate-400">Source: Big Ten 2026–27 television schedule. Times and networks may change. Tournament excluded.</p>
  {selected&&<div role="dialog" aria-modal="true" aria-labelledby="matchup-title" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3" onKeyDown={e=>{if(e.key==="Escape")setSelected(null);}}><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-600 bg-slate-900 p-5 shadow-xl"><div className="flex items-start justify-between gap-4"><div><h2 id="matchup-title" className="text-2xl font-bold">{selected.away} at {selected.home}</h2><p className="text-slate-300">{dateLabel(selected.date)} • {selected.time} ET • {selected.tv}</p><p className="mt-2 text-yellow-300">{roster(selected.away).length+roster(selected.home).length} fantasy players involved</p></div><button type="button" autoFocus className="rounded bg-slate-700 px-4 py-2" onClick={()=>setSelected(null)}>Close ✕</button></div>
    {[selected.away,selected.home].map(school=><section key={school} className="mt-6"><h3 className="mb-2 text-xl font-bold text-yellow-300">{school}</h3>{roster(school).length===0?<p className="text-slate-300">No drafted players from this school.</p>:<div className="overflow-x-auto"><table className="w-full text-left"><thead className="bg-slate-700"><tr><th className="p-3">Player</th><th className="p-3">Fantasy Owner</th></tr></thead><tbody>{roster(school).map(p=><tr key={p.name} className="border-b border-slate-700"><td className="p-3">{p.name}</td><td className="p-3">{p.owner}</td></tr>)}</tbody></table></div>}</section>)}
    <button type="button" className="mt-6 rounded bg-blue-600 px-5 py-3 font-semibold" onClick={()=>setSelected(null)}>Back to schedule</button>
   </div></div>}
 </div></main>;
}
