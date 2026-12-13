export const max_lenght=(name,number)=>{

    if(name==="cantidad"){
        return number.length<=8 && /^\d*$/.test(number);
    }else if(name==="titulo"){
        return number.length<=30;
    }else if(name==="desc"){
        return number.length<=50;
    }else{
        return true
    }
}