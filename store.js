// ===== KONFIGURASI TOKO =====
const CFG={nama:"Geby bakery",wa:"6281246105011",user:"Admin_GebyTanamal",
 hash:"240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"}; // SHA-256 dari password (default: admin123)
const norm=d=>Array.isArray(d)?{kategori:[...new Set(d.map(k=>k.kategori))],kue:d}:d;
const Store={
 async pub(){const r=await fetch("data/kue.json?"+Date.now());return norm(await r.json())},
 draft(){try{const d=JSON.parse(localStorage.getItem("kue_draft"));return d?norm(d):null}catch(e){return null}},
 save(d){localStorage.setItem("kue_draft",JSON.stringify(d))},
 clear(){localStorage.removeItem("kue_draft")}
};
async function sha(s){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));
 return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const rp=n=>"Rp "+Number(n).toLocaleString("id-ID");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pic=k=>k.gambar?'<img src="'+esc(k.gambar)+'" alt="" onerror="this.remove()">':"🍰";
const PV=/preview/.test(location.search)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
Store.load=()=>Promise.resolve(PV&&Store.draft()||Store.pub());
const kode=k=>"K"+String(k.id).slice(-4).padStart(4,"0");
