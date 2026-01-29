var userEmail=document.querySelector("#inputEmail")
var userPassword=document.querySelector("#inputPassword")
var loginBtn=document.querySelector("#login")
var getEmail=localStorage.getItem("email")
var getPassword=localStorage.getItem("password")

loginBtn.addEventListener("click", function(e){
    e.preventDefault()
    if(userEmail.value==="" || userPassword.value===""){
        alert("enter your data")
    }else if(getEmail &&getEmail.trim() ===userEmail.value.trim() && getPassword &&getPassword.trim()===userPassword.value.trim()){

        setTimeout(() =>{
            window.location="index.html"
        })
    }else{
        alert("no")
    }
})