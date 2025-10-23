import "./01.scss"

const btn=document.querySelector(".container2 .btn")
let toggle = true;
btn.addEventListener("click",()=>{
    if(toggle){
        btn.classList.add("active")
        btn.textContent='ON'
    } else{
        btn.classList.remove("active")
        btn.textContent='OFF'
    }
    toggle = !toggle
})