/**
 * for a given string tell me whether it has even number of character or not
 */

function evenSizedString(str){
    const size = str.length;
    if(size % 2 == 0){
        console.log('even size');
        return true;
    }
    else{
        console.log('odd size');
        return false;
    }
    console.log(str, size);
}

// evenSizedString('Dhakaa');
// evenSizedString('Rajendrapur');


function doubleOrTriple(number, doDouble){
    if(doDouble == true){
        const result = number * 2;
        return result;
    }
    else{
        const result = number * 3;
        return result;
    }
}

// console.log(doubleOrTriple(5, true));
// console.log(doubleOrTriple(5, false));


function numberOfElements(numbers){
    const len = numbers.length;
    return len; 
}

numberOfElements([12, 45, 78, 44115, 4, 5])