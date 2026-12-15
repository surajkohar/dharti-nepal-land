const timeZone='Asia/Kathmandu';export function formatDateTime(iso:string){return new Intl.DateTimeFormat('en-GB',{timeZone,day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(iso))+' Nepal Time'}
export function formatTime(iso:string){return new Intl.DateTimeFormat('en-GB',{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(iso))}
export function durationText(ms:number){const s=Math.max(0,Math.floor(ms/1000));return `${Math.floor(s/3600)}h ${Math.floor(s%3600/60)}m ${s%60}s`}
export function remaining(iso:string){const m=Math.max(0,Math.ceil((Date.parse(iso)+7200000-Date.now())/60000));return `${Math.floor(m/60)}h ${m%60}m left`}
