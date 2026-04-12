const words=["AI Creator","Web Developer","Content Creator"];
let i=0,j=0;

function type(){
 let el=document.querySelector(".typing");
 el.innerHTML=words[i].substring(0,j++);
 if(j>words[i].length){j=0;i=(i+1)%words.length;}
 setTimeout(type,100);
}
type();
