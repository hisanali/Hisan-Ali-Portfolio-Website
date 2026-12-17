(()=>{
 if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/vectenvo/sw.js',{scope:'/vectenvo/'})
   .catch(error=>console.warn('Vectenvo offline mode unavailable',error));
 }
 const url=new URL(location.href);
 if(!url.searchParams.has('install')||matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
 const hint=document.createElement('div');
 hint.setAttribute('role','status');
 hint.style.cssText='position:fixed;z-index:9999;right:12px;bottom:48px;max-width:min(330px,90vw);padding:16px;background:#26282c;color:white;box-shadow:0 3px 20px #0009;border:1px solid #555;line-height:1.6';
 const close=document.createElement('button');
 close.textContent='Dismiss';
 function dismiss(){
  hint.remove();
  const current=new URL(location.href);
  current.searchParams.delete('install');
  history.replaceState(null,'',current);
 }
 close.onclick=dismiss;
 const message=document.createElement('p');
 const help=/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&!/(Chrome|Edg)/.test(navigator.userAgent)
  ? 'In Safari, use Share → Add to Dock or Add to Home Screen to install Vectenvo.'
  : 'To install Vectenvo, choose Install app or Add to Home Screen in your browser menu if available.';
 message.textContent=help;
 hint.append(message,close);
 document.body.append(hint);
 function offer(prompt){
  const install=document.createElement('button');
  install.textContent='Install Vectenvo';
  install.className='primary';
  message.replaceChildren(install);
  install.onclick=async()=>{
   install.disabled=true;
   try{
    const result=await prompt();
    if(result?.outcome==='dismissed')message.textContent=help;
    else dismiss();
   }catch{message.textContent=help}
  };
 }
 if(typeof navigator.install==='function')offer(()=>navigator.install());
 addEventListener('beforeinstallprompt',event=>{
  if(!hint.isConnected)return;
  event.preventDefault();
  offer(()=>event.prompt());
 });
 addEventListener('appinstalled',dismiss);
})();
