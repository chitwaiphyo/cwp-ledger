/* Show an update notice. Reload only after the owner confirms saved work. */
(function(){
  const appVersion=document.querySelector('meta[name="cwp-app-version"]')?.content;
  function showUpdate(version){
    if(document.getElementById("newVerBar"))return;
    const notice=document.createElement("div");
    notice.id="newVerBar";
    notice.setAttribute("role","status");
    notice.style.cssText="position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;background:#17694a;color:#fff;padding:10px 14px;border-radius:12px;max-width:calc(100% - 32px)";
    notice.append(document.createTextNode(version?"ဗားရှင်းအသစ် ("+version+") ရပါပြီ။ ":"App update ရပါပြီ။ "));
    const button=document.createElement("button");
    button.type="button";
    button.textContent="ပြန်ဖွင့်မည်";
    button.onclick=()=>{
      if(window.confirm("မသိမ်းရသေးတဲ့ ပြင်ဆင်ချက်တွေကို သိမ်းပြီးပြီလား။"))location.reload();
    };
    notice.append(button);
    document.body.appendChild(notice);
  }
  let busy=false;
  async function check(){
    if(busy||!appVersion)return;
    busy=true;
    try{
      const response=await fetch("./?vc="+Date.now(),{cache:"no-store",redirect:"error"});
      if(!response.ok)return;
      const content=await response.text();
      const version=content.match(/<meta name="cwp-app-version" content="([^"]+)"/)?.[1];
      if(version&&version!==appVersion&&document.body)showUpdate(version);
    }catch(error){}
    finally{busy=false}
  }
  if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("controllerchange",check);
  addEventListener("load",()=>setTimeout(check,4000));
  addEventListener("focus",check);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)check()});
  setInterval(check,10*60e3);
})();
