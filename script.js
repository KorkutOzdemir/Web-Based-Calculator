const display = document.getElementById("display")

function displayGo(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculateDisplay(){
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "error"
    }

}

