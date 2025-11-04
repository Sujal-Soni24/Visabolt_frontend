let loginBox= document.querySelector(".box");

let numberBox= document.querySelector(".form-control");

numberBox.addEventListener("focus",function(){
    loginBox.style.display="block";
    loginBox.style.border="2px solid black";
})


let input=document.querySelector("#phone");
let submit=document.querySelector(".button");
let error=document.querySelector(".error");
error.style.display="none";

submit.addEventListener("click",function(e){
    e.preventDefault();

    if(input.value.length !==13){
        error.style.display="block";
        // error.textContent="Please enter valid phone number";
    }else if(input.value.length===0){
        error.style.display="block";
    }
     else{
            error.style.display="none";
        }
});

