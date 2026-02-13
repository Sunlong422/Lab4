//Exercise1 
function leap_year() {
    const myPara = document.getElementById("leap");
    let str = prompt();
    if (str % 4 == 0){
        myPara.innerHTML = str + " is Leap Year!";
    }else{
        myPara.innerHTML = str+" is NOT Leap Year!";
    }
}

//Exercise2 
function Color() {
    let myColor = ["Red", "Green", "White", "Black"];
    const colortxt = document.getElementById("MyColor");
    let str = " ";
    for(let i = 0; i< myColor.length ; i++){
        if ( i+1 == myColor.length){
            str += myColor[i];
        }else{
            str += myColor[i] + ", ";
        }
    }
    colortxt.innerHTML = str;
}
Color();

//Exercise3
function current_time(){
    const current=new Date();
    let time=document.getElementById("date");

    let hour=current.getHours().toString().padStart(2, '0');
    let minute=current.getMinutes().toString().padStart(2, '0');
    let second=current.getSeconds().toString().padStart(2, '0');

    time.innerHTML= hour +':' + minute + ':' + second;
}
current_time();
setInterval(current_time, 1000);

function check_greeting() {
    let hour = new Date().getHours();
    let message = "";
    
    if (hour >= 0 && hour < 12){
        message = "good morning";
    }

    else if (hour >= 12 && hour < 18){
        message = "good afternoon";
    } 
    
    else{
        message = "good evening";
    }
    document.getElementById("greeting-time").innerHTML = message;
}

//Exercise4

function encrypt() {
    let text = document.getElementById("textInput").value;
    let shift = parseInt(document.getElementById("shiftInput").value);
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char >= 'A' && char <= 'Z') {
            let code = char.charCodeAt(0);
            result += String.fromCharCode(((code - 65 + shift) % 26) + 65);
        }
        else if (char >= 'a' && char <= 'z') {
            let code = char.charCodeAt(0);
            result += String.fromCharCode(((code - 97 + shift) % 26) + 97);
        }
        else {
            result += char;
        }
    }

    document.getElementById("result").textContent = result;
}

function decrypt() {
    let text = document.getElementById("textInput").value;
    let shift = parseInt(document.getElementById("shiftInput").value);
    let result = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char >= 'A' && char <= 'Z') {
            let code = char.charCodeAt(0);
            result += String.fromCharCode(((code - 65 - shift + 26) % 26) + 65);
        }
        else if (char >= 'a' && char <= 'z') {
            let code = char.charCodeAt(0);
            result += String.fromCharCode(((code - 97 - shift + 26) % 26) + 97);
        }
        else {
            result += char;
        }
    }

    document.getElementById("result").textContent = result;
}