const textInput = document.querySelector("#text-input");
const charCounter = document.querySelector("#charCounter");
const rewrite = document.querySelector("#rewrite")


const maxLimit= 50
textInput.addEventListener("input",function(){
    let value =  textInput.value.length;

     if(value >= maxLimit){
        textInput.disabled = true; 
        charCounter.textContent = "Your Limit has been Completed"
        charCounter.style.color= "red";
     }else {
        charCounter.textContent = `${value} / ${maxLimit} `;
        charCounter.style.color= "#48e288ff";
     }

})
rewrite.addEventListener("click",function(){
    textInput.disabled = false;
    textInput.value = ""
    charCounter.textContent = `0 / ${maxLimit}`
    charCounter.style.color= "#48e288ff";
})