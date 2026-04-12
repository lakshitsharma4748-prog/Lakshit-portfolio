window.onload=function(){
 document.getElementById("loader").style.display="none";
}

document.addEventListener("mousemove",e=>{
 const cursor=document.querySelector(".cursor");
 cursor.style.top=e.clientY+"px";
 cursor.style.left=e.clientX+"px";
});

const words=["AI Creator","Web Developer","Content Creator"];
let i=0,j=0,current="",del=false;

function type(){
 let el=document.querySelector(".typing");
 if(!del){
  current=words[i].substring(0,j++);
  if(j>words[i].length){del=true;setTimeout(type,800);return;}
 }else{
  current=words[i].substring(0,j--);
  if(j<0){del=false;i=(i+1)%words.length;}
 }
 el.innerHTML=current;
 setTimeout(type,del?40:80);
}
type();
