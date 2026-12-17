(()=>{
 if(!new URLSearchParams(location.search).has('install')||matchMedia('(display-mode: standalone)').matches)return
 const hint=document.createElement('aside')
 hint.setAttribute('role','status')
 hint.style.cssText='position:fixed;z-index:9999;right:12px;bottom:48px;max-width:min(330px,90vw);padding:16px;background:#26282c;color:white;box-shadow:0 3px 20px #0009;border:1px solid #555;line-height:1.6'
 const close=document.createElement('button')
 close.textContent='Dismiss'
 close.onclick=()=>hint.remove()
 const message=document.createElement('p')
 message.textContent=/iPhone|iPad|Macintosh/.test(navigator.userAgent)?'In Safari, use Share → Add to Dock or Add to Home Screen.':'Use Install app in your browser menu if available. You can also edit in this tab.'
 hint.append(message,close)
 document.body.append(hint)
 addEventListener('beforeinstallprompt',event=>{
  event.preventDefault()
  const install=document.createElement('button')
  install.textContent='Install Cinenvo'
  install.className='primary'
  message.replaceChildren(install)
  install.onclick=async()=>{try{await event.prompt()}finally{hint.remove()}}
 })
 addEventListener('appinstalled',()=>hint.remove())
})()
