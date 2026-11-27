function ValidationPass(){
    const previouspass="TECH2026"
    const password=document.getElementById("password").ariaValueMax;
    if(password==previouspass){
        alert("valid");}
        else{
            alert("invalid");}
    }