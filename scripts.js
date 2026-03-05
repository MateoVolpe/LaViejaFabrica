// animaciones al hacer scroll

window.addEventListener("scroll",function(){

let reveals=document.querySelectorAll(".reveal")

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight
let revealTop=reveals[i].getBoundingClientRect().top
let revealPoint=100

if(revealTop < windowHeight - revealPoint){

reveals[i].classList.add("active")

}

}

})


// slider reseñas

let index=0
let reviews=document.querySelectorAll(".review")

function showReview(){

reviews.forEach(r=>r.classList.remove("active"))

index++

if(index>reviews.length-1){
index=0
}

reviews[index].classList.add("active")

}

setInterval(showReview,4000)