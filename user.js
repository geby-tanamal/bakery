let data=[],cats=[],cur="";const q=s=>document.querySelector(s);
document.title=CFG.nama;q("h1").textContent="🎂 "+CFG.nama;
function chips(){q("#k").innerHTML=["",...cats.filter(c=>data.some(k=>k.kategori===c))]
 .map(c=>`<button class="chip${c===cur?" on":""}" data-c="${esc(c)}">${c?esc(c):"Semua"}</button>`).join("")}
function render(){
 const t=q("#s").value.toLowerCase();
 const l=data.filter(k=>(!cur||k.kategori===cur)&&(k.nama+k.deskripsi).toLowerCase().includes(t));
 q("#g").innerHTML=l.length?l.map(k=>`<a class="card ${k.tersedia?"":"hab"}" href="produk.html?id=${encodeURIComponent(k.id)}">
 <div class="img">${pic(k)}</div><div class="in"><h3>${esc(k.nama)}</h3><div class="cat">${esc(k.kategori)}${k.tersedia?"":" · Habis"}</div>
 <div class="price">${rp(k.harga)}</div></div></a>`).join(""):"<p>Kue tidak ditemukan.</p>";
}
q("#k").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cur=b.dataset.c;chips();render()};
q("#s").oninput=render;
Store.load().then(d=>{data=d.kue;cats=d.kategori;chips();render()}).catch(()=>q("#g").textContent="Gagal memuat katalog.");
q("#yr").textContent=new Date().getFullYear();q("#nm").textContent=CFG.nama;q("#wa").href="https://wa.me/"+CFG.wa;
if(PV)q("h1").insertAdjacentHTML("afterend","<small>(pratinjau draft admin)</small>");
