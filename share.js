document.querySelector('#share').onclick=async()=>{
const url=document.querySelector('link[rel=canonical]').href, title=document.title, feedback=document.querySelector('#ok');
try{if(navigator.share){await navigator.share({title,url});return}
await navigator.clipboard.writeText(url);feedback.textContent=' Ссылка скопирована'}catch(e){if(e.name!=='AbortError')feedback.textContent=' '+url}
};