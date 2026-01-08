/**
 * Objective: write a function to give me the sum of all numbers in an array
 */

function sumOfNumbers(numbers){
    let sum = 0;
    for(const number of numbers){
        console.log(number);
        sum = sum + number;
    }
    return sum;
}

const numbs = [4, 6, 1, 6];
const sum = sumOfNumbers(numbs);
console.log('Sum of numbers is', sum);


/**
 * Create a function that will return only the even numbers
 */

function evenNumberOnly(ages){
    const evens = [];
    for(let i=0; i<ages.length; i++){
        if(ages[i]%2 === 0){
            console.log(ages[i]); //even number gulo peye jabo
            evens.push(ages[i]);
        }
    }
    return evens; //even value gulo return korbe
    
}

const ages = [5, 8, 91, 24, 6];
const evens = evenNumberOnly(ages);
console.log('even numbers are: ', evens);


// sum of even numbers

function sumOfEvenValues(values){
    let sumEven = 0;
    for(const value of values){
        if(value % 2 === 0){
            console.log(value);
            sumEven+=value;
        }
    }
    return sumEven;
}

const values = [4,6,45,67];
const sumEven = sumOfEvenValues(values);
console.log('sum of the even value is: ', sumEven);