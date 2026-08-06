let n = prompt('Enter your no.');
let arr = [];
for(let i=0; i<n; i++){
    arr[i] = i+1;
}
let sum = arr.reduce((res, curr) => {return res + curr;});
let prod = arr.reduce((pro, curr) => {return pro *curr;});
console.log('Sum of first '+n+' natural numbers is: '+sum);
console.log('Product of first '+n+' natural numbers is: '+prod);

let arr2 = [67,94,100, 45, 93, 12, 86, 78, 89, 90];
let arr3 = arr2.filter((marks) => {return marks>90;});
console.log('Marks greater than 90: '+arr3);