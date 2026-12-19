const q=s=>document.querySelector(s);let data=[],cats=[],G="",GAL=[];
document.title="Admin - "+CFG.nama;
const small=f=>new Promise(r=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{
 const s=Math.min(1,800/Math.max(i.width,i.height)),c=document.createElement("canvas");
 c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);
 URL.revokeObjectURL(u);r(c.toDataURL("image/jpeg",.72))};i.src=u});
function prev(){const t=(s,a)=>`<div class="th"><img src="${esc(s)}" alt=""><button type="button" class="del" ${a}>×</button></div>`;
 q("#pg").innerHTML=G?t(G,"data-rg"):"";q("#pgal").innerHTML=GAL.map((s,i)=>t(s,`data-rx="${i}"`)).join("")}
q("#fg").onchange=async e=>{if(e.target.files[0]){G=await small(e.target.files[0]);q("#ug").value="";prev()}e.target.value=""};
q("#fgal").onchange=async e=>{for(const f of e.target.files)GAL.push(await small(f));prev();e.target.value=""};
q("#ug").oninput=e=>{G=e.target.value.trim();prev()};
q("#kf").addEventListener("click",e=>{const d=e.target.dataset;
 if("rg" in d){G="";q("#ug").value="";prev()}if(d.rx!==undefined){GAL.splice(+d.rx,1);prev()}});
q("#kf").addEventListener("reset",()=>{q("#kf").elements.id.value="";G="";GAL=[];q("#ug").value="";setTimeout(prev)});
const ok=()=>sessionStorage.getItem("adm")==="1";
function show(){q("#login").classList.toggle("hide",ok());q("#app").classList.toggle("hide",!ok());if(ok())init()}
q("#lf").onsubmit=async e=>{e.preventDefault();
 const u=q("#u").value.trim(),h=await sha(q("#pw").value);
 if(u===CFG.user&&h===CFG.hash){sessionStorage.setItem("adm","1");q("#pw").value="";show()}
 else q("#er").textContent="Username atau password salah."};
q("#out").onclick=()=>{sessionStorage.removeItem("adm");show()};
async function init(){const d=Store.draft()||await Store.pub();data=d.kue;cats=d.kategori;list();
 q("#rp").value=localStorage.getItem("gh_repo")||"";q("#tk").value=localStorage.getItem("gh_tk")||sessionStorage.getItem("gh_tk")||"";q("#rm").checked=!!localStorage.getItem("gh_tk")}
function persist(){try{Store.save({kategori:cats,kue:data});list();autoPub()}catch(e){alert("Penyimpanan browser penuh. Hapus/kecilkan beberapa gambar atau export dulu.")}}
function list(){
 const sel=q("#kt"),v=sel.value;
 sel.innerHTML='<option value="">— pilih kategori —</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join("");sel.value=v;
 q("#cl").innerHTML=cats.map(c=>`<li>${esc(c)} <span class="cat">${data.filter(k=>k.kategori===c).length} kue</span><button class="del" data-dc="${esc(c)}">Hapus</button></li>`).join("");
 const f=q("#sk").value.trim().toLowerCase(),vis=data.filter(k=>!f||(kode(k)+" "+k.nama).toLowerCase().includes(f));
 q("#tb").innerHTML=vis.length?vis.map(k=>`<tr><td>${esc(k.nama)}<br><span class="cat">Kode ${kode(k)}</span></td><td>${esc(k.kategori)}</td><td>${rp(k.harga)}</td>
 <td>${k.tersedia?"Ada":"Habis"}</td><td class="row"><button class="alt" data-e="${k.id}">Edit</button><button class="del" data-d="${k.id}">Hapus</button></td></tr>`).join(""):`<tr><td colspan="5">Tidak ada kue dengan kode atau nama itu.</td></tr>`;
 const dd=localStorage.getItem("kue_draft");
 q("#dr").textContent=!dd?"Sinkron dengan data publik.":dd===localStorage.getItem("kue_pubsig")?"Sudah dipublikasikan. Toko diperbarui GitHub dalam 1-10 menit.":"Ada perubahan yang belum dipublikasikan ke toko."}
q("#sk").oninput=list;
q("#cf").onsubmit=e=>{e.preventDefault();const n=q("#cn").value.trim();
 if(!n)return;if(cats.some(c=>c.toLowerCase()===n.toLowerCase())){alert("Kategori sudah ada. Pilih saja di form kue.");return}
 cats.push(n);q("#cn").value="";persist()};
q("#cl").onclick=e=>{const c=e.target.dataset.dc;if(c===undefined)return;
 const n=data.filter(k=>k.kategori===c).length;
 if(n){alert("Kategori masih dipakai "+n+" kue. Pindahkan atau hapus kuenya dulu.");return}
 if(confirm("Hapus kategori ini?")){cats=cats.filter(x=>x!==c);persist()}};
q("#tb").onclick=e=>{const d=e.target.dataset;
 if(d.d&&confirm("Hapus kue ini?")){data=data.filter(k=>k.id!=d.d);persist()}
 if(d.e){const k=data.find(x=>x.id==d.e);const f=q("#kf");
  f.elements.id.value=k.id;f.elements.nama.value=k.nama;f.elements.kategori.value=k.kategori;f.elements.harga.value=k.harga;
  G=k.gambar||"";GAL=[...(k.galeri||[])];q("#ug").value=G.startsWith("data:")?"":G;prev();
  f.elements.deskripsi.value=k.deskripsi;f.elements.tersedia.checked=k.tersedia;scrollTo(0,0)}};
q("#kf").onsubmit=e=>{e.preventDefault();const f=e.target,E=f.elements;
 const k={id:E.id.value||Date.now(),nama:E.nama.value.trim(),kategori:E.kategori.value,
  harga:+E.harga.value,gambar:G,galeri:GAL,deskripsi:E.deskripsi.value.trim(),tersedia:E.tersedia.checked};
 const i=data.findIndex(x=>x.id==k.id);i<0?data.push(k):data[i]=k;f.reset();persist()};
q("#exp").onclick=()=>{const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([JSON.stringify({kategori:cats,kue:data},null,2)],{type:"application/json"}));a.download="kue.json";a.click()};
q("#imp").onchange=async e=>{try{let d=JSON.parse(await e.target.files[0].text());
 if(Array.isArray(d))d={kategori:[...new Set(d.map(k=>k.kategori))],kue:d};
 if(!d.kue||!d.kategori)throw 0;data=d.kue;cats=d.kategori;persist()}catch(x){alert("File JSON tidak valid")}};
q("#rst").onclick=async()=>{if(confirm("Buang perubahan lokal?")){Store.clear();const d=await Store.pub();data=d.kue;cats=d.kategori;list()}};
document.addEventListener("click",e=>{const b=e.target.closest(".eye");if(!b)return;
 const i=b.previousElementSibling,s=i.type==="password";i.type=s?"text":"password";b.textContent=s?"🙈":"👁"});
show();

const b64=t=>btoa(unescape(encodeURIComponent(t)));
let pt=0,tt=0,busy=false,again=false;
function say(t){q("#ps").textContent=t;const o=q("#toast");o.textContent=t;o.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>o.classList.remove("on"),5000)}
const cfgOk=()=>/^[\w.-]+\/[\w.-]+$/.test(q("#rp").value.trim())&&q("#tk").value.trim();
function autoPub(){clearTimeout(pt);
 if(!cfgOk()){say("Tersimpan di draft. Isi repo & token di panel Publikasikan agar otomatis tampil di toko.");return}
 say("Menyimpan ke toko...");pt=setTimeout(pubNow,700)}
async function pubNow(){
 if(busy){again=true;return}
 if(!cfgOk()){say("Isi repo (contoh: budi/toko-kue) dan token GitHub dulu.");return}
 const repo=q("#rp").value.trim(),tk=q("#tk").value.trim();
 busy=true;say("Mengirim ke GitHub...");
 const url="https://api.github.com/repos/"+repo+"/contents/data/kue.json",H={Authorization:"Bearer "+tk,Accept:"application/vnd.github+json"};
 const body=JSON.stringify({kategori:cats,kue:data});
 try{const g=await fetch(url,{headers:H});let sha;
  if(g.ok)sha=(await g.json()).sha;else if(g.status!==404)throw new Error("Gagal membaca repo ("+g.status+"). Cek nama repo dan token.");
  const r=await fetch(url,{method:"PUT",headers:{...H,"Content-Type":"application/json"},
   body:JSON.stringify({message:"Update katalog dari admin",content:b64(JSON.stringify(JSON.parse(body),null,2)),sha})});
  if(!r.ok)throw new Error("Gagal menyimpan ("+r.status+"). Token harus punya izin Contents: Read and write untuk repo ini.");
  localStorage.setItem("gh_repo",repo);localStorage.setItem("kue_pubsig",body);
  if(q("#rm").checked){localStorage.setItem("gh_tk",tk);sessionStorage.removeItem("gh_tk")}else{sessionStorage.setItem("gh_tk",tk);localStorage.removeItem("gh_tk")}
  list();say("Berhasil dikirim! Toko diperbarui dalam 1-10 menit (muat ulang dengan Ctrl+F5).")}
 catch(e){say(e.message)}
 finally{busy=false;if(again){again=false;pubNow()}}}
q("#pub").onclick=()=>pubNow();
q("#rm").onchange=e=>{if(!e.target.checked)localStorage.removeItem("gh_tk")};
