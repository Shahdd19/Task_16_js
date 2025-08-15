

function convertValue() {

    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    
    if(dollar=="") {
        result.innerHTML = "Enter A Value";
        return false;
    }else if (isNaN(dollar)){
        result.innerHTML = "Enter A Number";
        return false;
    }else if (dollar<0){
        result.innerHTML = "Enter A Positive Number";
        return false;
    }else if (dollar==0){
        result.innerHTML = "Enter A Number Greater Than Zero";
        return false;
    }else{
        result.innerHTML = dollar*50;
        return false;
    }
    
}


