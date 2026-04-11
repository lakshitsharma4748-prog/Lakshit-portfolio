window.onload = function(){
  document.getElementById("loader").style.display="none";
}

const text=["AI Creator","Web Developer"];
let i=0,j=0,current="",del=false;

function type(){
 let el=document.querySelector(".typing");
 if(!del && j<=text[i].length){
  current=text[i].substring(0,j++);
 }else if(del && j>=0){
  current=text[i].substring(0,j--);
 }
 el.innerHTML=current;

 if(j==text[i].length) del=true;
 if(j==0){del=false;i=(i+1)%text.length;}

 setTimeout(type,del?50:100);
}
type();
