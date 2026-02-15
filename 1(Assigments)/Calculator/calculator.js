const display = document.getElementById("display")

function ABC (input){
    display.value += input
}

function cleareverything (){

    display.value = "";
}
function ANS  (){
try{display.value =eval(display.value)}
catch(error){display.value = "error"}

}