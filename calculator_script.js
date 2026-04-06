 function press(value){
    document.getElementById("display").value += value;
 }
 
 function calculate(){ 
    try{
        let exp = 
    document.getElementById("display").value;
    document.getElementById("display").value =
    eval(exp);
}catch{
     document.getElementById("display").value = "Error";
    }
 }
 function clearDisplay(){
    document.getElementById("display").value = "";
 }
 function backspace(){
    let value = 
     document.getElementById("display").value;
      document.getElementById("display").value = value.slice(0,-1);
 }