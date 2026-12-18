/* check version when a new service worker takes over; show a bar when the server has a newer APP_VER */
(function(){
  if("serviceWorker" in navigator){navigator.serviceWorker.addEventListener("controllerchange",()=>chk())}
  let busy=0;
  async function chk(){const release=window.cwpRelease;const current=release?.version??(typeof APP_VER==="undefined"?null:APP_VER);if(busy||!current)return;busy=1;
    try{const t=await (await fetch("./?vc="+Date.now(),{cache:"no-store"})).text();const m=t.match(/const APP_VER="([^"]+)"/);
      if(m&&/^\d+\.\d+\.\d+$/.test(m[1])&&m[1]!==current&&!document.getElementById("newVerBar")){release?.pause?.();const d=document.createElement("div");d.id="newVerBar";
        d.style.cssText="position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;background:#17694a;color:#fff;padding:10px 14px;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;font-size:14px;max-width:calc(100% - 32px)";
        d.innerHTML='ဗားရှင်းအသစ် ('+m[1]+') ရပါပြီ <button style="background:#fff;color:#17694a;border:0;border-radius:8px;padding:6px 10px;font-weight:700">ပြန်ဖွင့်မည်</button>';
        d.querySelector("button").onclick=async()=>{
          try{
            if(release?!await release.canReload():!await qLoad()||Q.length||flushing||savingOps){
              alert("Sync ပြီးမှ ပြန်ဖွင့်ပါ။");return;
            }
            if(confirm("မသိမ်းရသေးသော စာများကို စစ်ပြီးပြီလား။"))location.reload();
          }catch{alert("Sync Queue စစ်ပါ။")}
        };document.body.appendChild(d)}}catch(e){}
    busy=0}
  addEventListener("load",()=>setTimeout(chk,4000));addEventListener("focus",chk);document.addEventListener("visibilitychange",()=>{if(!document.hidden)chk()});setInterval(chk,10*60e3);
})();
