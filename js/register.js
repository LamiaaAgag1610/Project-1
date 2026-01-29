var firstName=document.querySelector("#first-name")
var lastName=document.querySelector("#last-name")
var email=document.querySelector("#inputEmail")
var password=document.querySelector("#inputPassword")
var registerBtn=document.querySelector("#register")

registerBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(firstName.value===""||lastName.value===""||password.value==="" ){
                alert("enter your data")
    }else{
        localStorage.setItem("firstName",firstName.value);
        localStorage.setItem("lastName",lastName.value);
        localStorage.setItem("email",email.value);
        localStorage.setItem("password",password.value);

        alert("Account created successfully!")

        setTimeout(()=>{
            window.location="login.html"
        },1500);
    }
})