const q=s=>document.querySelector(s);
q("h1").textContent="🎂 "+CFG.nama;
Store.load().then(d=>{
 const k=d.kue.find(x=>x.id==new URLSearchParams(location.search).get("id"));
 if(!k){q("#p").innerHTML='<p>Kue tidak ditemukan. <a href="index.html">Kembali ke katalog</a></p>';return}
 document.title=k.nama+" - "+CFG.nama;
 const im=[k.gambar,...(k.galeri||[])].filter(Boolean);
 q("#p").innerHTML=`<div class="dt"><div><div class="img big" id="mi">${pic(k)}</div>${im.length>1?`<div class="thumbs">${im.map(x=>`<img src="${esc(x)}" alt="">`).join("")}</div>`:""}</div>
 <div><div class="cat">${esc(k.kategori)} · Kode ${kode(k)}</div><h2>${esc(k.nama)}</h2><div class="price">${rp(k.harga)}</div><p>${esc(k.deskripsi)}</p>
 ${k.tersedia?`<label class="cat">Jumlah</label><div class="row"><button class="alt" id="mn" type="button">−</button><input id="jm" type="number" min="1" value="1" style="width:80px;text-align:center"><button class="alt" id="pl" type="button">+</button></div>
 <label class="cat">Catatan (opsional)</label><textarea id="ct" rows="2" placeholder="Contoh: tulisan di kue, jam ambil"></textarea>
 <div class="price" id="tt"></div><a id="wa" target="_blank"><button type="button">Pesan via WhatsApp</button></a>
 <p class="cat" style="text-transform:none;letter-spacing:0">Pesan sudah terisi otomatis, tinggal tekan kirim di WhatsApp.</p>`:"<p><b>Stok habis</b></p>"}</div></div>`;
 q("#p").querySelectorAll(".thumbs img").forEach(t=>t.onclick=()=>q("#mi").innerHTML='<img src="'+t.src+'" alt="">');
 if(!k.tersedia)return;
 const upd=()=>{const n=Math.max(1,parseInt(q("#jm").value)||1),c=q("#ct").value.trim();
  const m=`Halo ${CFG.nama}, saya ingin memesan:\n\nKode: ${kode(k)}\nProduk: ${k.nama}\nJumlah: ${n}\nHarga satuan: ${rp(k.harga)}\nTotal: ${rp(n*k.harga)}`+(c?`\nCatatan: ${c}`:"")+"\n\nTerima kasih.";
  q("#wa").href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(m);q("#tt").textContent="Total: "+rp(n*k.harga)};
 q("#jm").oninput=q("#ct").oninput=upd;
 q("#mn").onclick=()=>{q("#jm").value=Math.max(1,(+q("#jm").value||1)-1);upd()};
 q("#pl").onclick=()=>{q("#jm").value=(+q("#jm").value||1)+1;upd()};upd();
}).catch(()=>q("#p").textContent="Gagal memuat data.");
