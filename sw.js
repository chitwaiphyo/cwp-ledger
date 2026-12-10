// Cache only the app shell. Keep prior generations available for rollback.
const APP_VERSION='Foot360-rc-013-a';
const CACHE_CHANNEL='app';
const scope=new URL(self.registration.scope);
const APP_CACHE='foot360-shell:'+CACHE_CHANNEL+':'+encodeURIComponent(scope.href)+':'+APP_VERSION;
const APP_FILES=new Set(['index.html','manifest.json','verchk.js','icon-180.png','icon-192.png','icon-512.png']);
if(CACHE_CHANNEL==='app'){
  for(const file of ['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'])APP_FILES.add(file);
}
const shellUrl=file=>new URL(file,scope).href;
const usable=response=>response.ok&&response.type==='basic'&&!response.redirected;
async function currentPage(response){
  const html=await response.clone().text();
  return html.match(/<meta name="cwp-app-version" content="([^"]+)"/)?.[1]===APP_VERSION;
}
async function installShell(){
  const files=await Promise.all([...APP_FILES].map(async file=>{
    const url=shellUrl(file);
    const response=await fetch(url,{cache:'no-store',redirect:'error'});
    if(!usable(response)||(file==='index.html'&&!await currentPage(response))){
      throw new Error('Incomplete or mismatched app shell');
    }
    return [url,response];
  }));
  const cache=await caches.open(APP_CACHE);
  await Promise.all(files.map(([url,response])=>cache.put(url,response)));
  await self.skipWaiting();
}
self.addEventListener('install',e=>e.waitUntil(installShell()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const file=url.pathname.slice(scope.pathname.length)||'index.html';
  if(!APP_FILES.has(file)||(url.search&&!(file==='index.html'&&url.search==='?emulator=1')))return;
  const key=shellUrl(file);
  e.respondWith((async()=>{
    const cache=await caches.open(APP_CACHE).catch(()=>null);
    try{
      const response=await fetch(e.request,{cache:'no-cache'});
      if(cache&&usable(response)){
        // A newer HTML response can be displayed but cannot poison this generation.
        try{if(file!=='index.html'||await currentPage(response))await cache.put(key,response.clone())}catch(error){}
      }
      return response;
    }catch(error){
      const cached=await cache?.match(key);
      if(cached)return cached;
      throw error;
    }
  })());
});
