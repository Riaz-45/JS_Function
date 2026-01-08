// Write a function all count_zero() which will take a binary string as a parameter and count how many 0's are there in the string.

function count_zero(binStr){
    let count = 0;
    for(let i = 0; i<binStr.length; i++){
        if(binStr[i] === "0"){
            count++;
        }
    }
    return count;
}

const binStr = "10010010";
const total = count_zero(binStr);
console.log('total zero: ', total);




