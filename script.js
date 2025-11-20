function reverseAndDisplay(){
    let num = parseInt(N.value);
                                        
    if(isNaN(num)){
        result.classList.add("error");
        R.innerHTML = "ERROR";
        errmsg.style.display = "block";

    }
    else{
    result.classList.remove("error");
    errmsg.style.display = "none"
    let res = reverseDigits(num); //Function call
    R.innerHTML = res;           //Display Result

    }          
}

function reverseDigits(num){
    //Negative sign
    let negSign = 1;
    if(num < 0)
        negSign = -1;

    num = Math.abs(num); //Convert into positive number

    //reverse the digits
    let reverse = 0;
    while(num != 0)
    {
        let digit = num % 10;                    //take last digit
        reverse = (reverse * 10) + digit;    //handle reverse order
        num = Math.floor(num / 10) ;                     //remove last digit
    }
    return reverse * negSign;
}