
//regesiter//
function regesiter(){
var name = document.getElementById("name").value;
var email = document.getElementById("email").value
var password = document.getElementById("password").value;
var confirmPassword= document.getElementById("confirmPassword").value
var error = document.getElementById("error");
var notSame= document.getElementById("notSame");

error.innerHTML="";
notSame.innerHTML="";

if(name=="" || email=="" || password=="" || confirmPassword==""){
    alert("please enter data in all fields");
    return;
}
if(password.length<8){
    error.innerHTML="your password must be at least 8 character or number";
    error.classList.add("red")
    return;
}

if(password!=confirmPassword){
    notSame.innerHTML="the confirm password not same password";
    notSame.classList.add("red")
    return;
}

var user =
    {
        name:name,
        email:email,
        password:password,
        connction:[],
        posts:[]

    }


var users = localStorage.getItem("users");

if(users==null){
    users=[]
}
else{
    users=JSON.parse(users)
}

users.push(user);
localStorage.setItem("users", JSON.stringify(users));
window.location.href="index.html";
};


//login//

function login(){
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var users = JSON.parse(localStorage.getItem("users"));
    var userFound = false;
    var currentUser;


    if(email == "" || password == ""){
    alert("Please enter email and password");
    return;
    }

    if(users==null){
        alert("user not found");
        return;
    }

    for(var i=0; i<users.length; i++){
        if(users[i].email==email && users[i].password==password){
            userFound=true;
            currentUser=users[i];
        }
    }

    if(userFound){
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        window.location.href="home.html";
    }

    else{
        alert("password or email is wrong");
    }
}



