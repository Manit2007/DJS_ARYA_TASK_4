let para=document.querySelector("p");
let btn=document.querySelector("button");
btn.addEventListener("click",function(){
    para.classList.add("newParagraph");
    para.classList.remove("paragraph");
});