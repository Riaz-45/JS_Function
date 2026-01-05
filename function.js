//---function declaration---

//  function function_name(){
//  ----
//  ----
//  }

function fruitsName(){
    console.log('banana');
    console.log('mango');
    console.log('apple');
    console.log('watermelon');
}


// ---call the function---

// function_name();



// fruitsName();


// ---square a number---
function square(number){
    const borgo = number * number;
    console.log('square number is: ',borgo);
}

square(5);

// ---add three numbers---
function add(num1, num2, num3){
    const sum = num1 + num2 + num3;
    console.log('summation of the number is: ',sum);
}

add(5,6,7);

function addAll(a, b, c, d, e){
    const total = a + b + c + d + e;
    console.log(a, b, c, d, e);
    console.log(total);
}

addAll(3,4,5,2,3);


function difference (num1, num2){
    const diff = num1 - num2;
    console.log(num1, num2, 'difference is', diff);
}
const fatherAge = 40;
const myAge = 10;

difference(fatherAge, myAge);



//return 

function tenTimes(num){
    const result = num * 10;
    return result;
}

function cutHalf(num){
    const half = num / 2;
    return half;
}

tenTimes(5);

const output = tenTimes(5);
console.log('output', output);

const bigNumber = tenTimes(99);


function add2(price1, price2){
    return price1 + price2;
}

const bill = add2(5, 60);

console.log(bill);