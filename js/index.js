var emailInput =document.getElementById('emailInput') ;
var passInput =document.getElementById('passInput') ;
var sumbnitBtni =document.getElementById('sumbnitBtni') ;
var SignUpBtn =document.getElementById('signUpBtn') ;

var unameInput =document.getElementById('unameInput') ;
var uemailInput =document.getElementById('uemailInput') ;
var upassInput =document.getElementById('upassInput') ;
var sumbnitBtnu =document.getElementById('sumbnitBtnu') ;
var SignInBtn =document.getElementById('signInBtn') ;

var SignUpPage=document.getElementById('SignUpPage') ;
var SignInPage=document.getElementById('SignInPage') ;

var navy=document.getElementById('Navbary') ;
var Home=document.getElementById('Home') ;

var homecon=document.getElementById('homecon') ;
console.log(SignInPage , SignUpPage);


function clear() {
    unameInput.value ="" ;
    uemailInput.value ="" ;
    upassInput.value ="" ;
    emailInput.value="" ;
    passInput.value="" ;
}
var profiles= [] ;
if (localStorage.getItem('profiles')!=null) {
    profiles=JSON.parse(localStorage.getItem('profiles')) ;
}

function ShowSignIn() {
    SignInPage.classList.replace('d-none','d-block') ;
    SignUpPage.classList.replace('d-block','d-none') ;
}
function ShowSignUp() {
    SignUpPage.classList.replace('d-none','d-block') ;
    SignInPage.classList.replace('d-block','d-none') ;
}
function Logout() {

    Home.classList.replace('d-block','d-none') ;
    navy.classList.replace('d-block','d-none') ;
    SignInPage.classList.replace('d-none','d-block') ;
    clear() ;   
}

function signUp() {
    var profile ={
        userName:unameInput.value ,
        userEmail:uemailInput.value ,
        userPassword:upassInput.value 
    }
    if (ValidProfile()) {
        profiles.push(profile)
        localStorage.setItem('profiles' , JSON.stringify(profiles));
        clear() ;        
    }

}
function ValidProfile(){
    var name =unameInput.value;
    var email = uemailInput.value;
    var password = upassInput.value;

    var nameRegex = /^[A-Za-z ]+$/;
    var emailRegex = /^[\w\.-]+@[\w\.-]+\.\w{2,}$/;
    var passwordRegex = /^[A-Za-z0-9]{6,}$/;

    if (!nameRegex.test(name)) {
      alert("Please enter a valid name (Please enter a valid name (letters and spaces only).");
      return false;
    }

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    if (!passwordRegex.test(password)) {
      alert("Password must be at least 6 characters and contain only letters and numbers.");
      return false;
    }

    return true;

}

function signIn() {
    var flag=false ;
    var namey="" ;
    for (let i = 0; i < profiles.length; i++) {
        if(profiles[i].userEmail==emailInput.value && profiles[i].userPassword==passInput.value ){
           flag=true ;
           namey=profiles[i].userName  ;
           break; 
        }
        
    }
    if(flag==true){
        Home.classList.replace('d-none','d-block') ;
        navy.classList.replace('d-none','d-block') ;
        SignInPage.classList.replace('d-block','d-none') ;
        homecon.innerHTML=namey;
        clear() ;
    }else {
        windodw.alert('passowrd or username is wrong') ;
    }
    
}



