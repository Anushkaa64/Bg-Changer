const boxes=document.querySelectorAll(".box");
const background=document.querySelector("body");



boxes.forEach((box) => {
    box.addEventListener("click",()=>{
       
        if(box.innerText=="Grey"){
            background.style.backgroundColor="grey"; 
        }else if(box.innerText=="Green"){
            background.style.backgroundColor="green"; 
        }else if(box.innerText=="Blue"){
            background.style.backgroundColor="Blue"; 
        }else if(box.innerText=="Pink"){
            background.style.backgroundColor="Pink"; 
        }
    })
    
});