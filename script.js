window.onload=function(){
 const loader=document.getElementById("loader");
 if(loader) loader.style.display="none";
 window.scrollTo(0,0);
};

document.addEventListener("mousemove",e=>{
 const c=document.querySelector(".cursor");
 c.style.left=e.clientX+"px";
 c.style.top=e.clientY+"px";
});

const words=["AI Creator","Web Developer","Content Creator"];
let i=0,j=0,current="",del=false;

function type(){
 let el=document.querySelector(".typing");
 if(!del){
  current=words[i].substring(0,j++);
  if(j>words[i].length){del=true;setTimeout(type,1000);return;}
 }else{
  current=words[i].substring(0,j--);
  if(j<0){del=false;i=(i+1)%words.length;}
 }
 el.innerHTML=current+"<span class='cursor-text'>|</span>";
 setTimeout(type,del?50:100);
}
type();
