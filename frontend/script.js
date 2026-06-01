const title = document.getElementById("title");
const langBtn = document.getElementById("langBtn");
let english = true;
langBtn.addEventListener("click",function(){
    if(english){
        title.innerHTML = "वापस स्वागत है";
        langBtn.innerHTML = "English";
        english = false;
    }
    else{
        title.innerHTML = "Welcome Back";
        langBtn.innerHTML = "हिन्दी";
        english = true;
    }
})
