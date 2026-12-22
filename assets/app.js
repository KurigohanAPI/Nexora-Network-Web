"use strict";
const menu=document.querySelector(".nav-toggle"), nav=document.querySelector("#main-nav");
const closeMenu=()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open");};
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";if(open)closeMenu();else{menu.setAttribute("aria-expanded","true");nav.classList.add("open");}});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){closeMenu();menu.focus();}});
window.matchMedia("(min-width: 821px)").addEventListener("change",closeMenu);
const toast=document.querySelector("#toast");let timer;
function show(message){clearTimeout(timer);toast.textContent=message;toast.hidden=false;timer=setTimeout(()=>{toast.hidden=true;},2500);}
async function copyText(value){if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(value);return true;}catch{}}const input=document.createElement("textarea");input.value=value;input.setAttribute("readonly","");input.style.cssText="position:fixed;left:-9999px;top:0;";document.body.append(input);input.select();let success=false;try{success=document.execCommand("copy");}catch{}input.remove();return success;}
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{const value=button.dataset.copy;const success=await copyText(value);show(success?value+" をコピーしました":"コピーできませんでした。表示された値を手動で選択してください。");button.focus();}));
