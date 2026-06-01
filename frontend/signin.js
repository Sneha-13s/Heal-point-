const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click",function(){
    alert("Login Successfully");
    setTimeout(function(){

        window.location.href = "patientDashboard.html";

    }, 1000);

});