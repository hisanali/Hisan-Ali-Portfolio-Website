(() => {
 const dialog=document.querySelector('.ve dialog');
 if(!dialog)return;
 const pieces=[...document.querySelectorAll('.ve [data-piece]')];
 let current=0;
 function show(index){
  current=(index+pieces.length)%pieces.length;
  const piece=pieces[current], article=piece.parentElement;
  const title=article.querySelector('h3').textContent;
  dialog.querySelector('h2').textContent=title;
  dialog.querySelector('small').textContent=article.querySelector('small').textContent;
  dialog.querySelector('p').textContent=piece.dataset.description;
  const image=dialog.querySelector('img');
  image.src=piece.querySelector('img').src;
  image.alt=piece.dataset.description;
  const [edit,download]=dialog.querySelectorAll('a');
  edit.href=article.querySelector('a').href;
  download.href=image.src;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
 }
 pieces.forEach((piece,i)=>piece.onclick=()=>show(i));
 dialog.querySelector('.ve-close').onclick=()=>dialog.close();
 dialog.querySelectorAll('.ve-nav button').forEach((button,i)=>button.onclick=()=>show(current+(i?1:-1)));
 dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft')show(current-1);
  if(e.key==='ArrowRight')show(current+1);
 };
})();
