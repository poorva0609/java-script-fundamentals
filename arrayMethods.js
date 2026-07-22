//for each loop
let arr = [100 , 200 , 300 , 400];

arr.forEach( (val,idx,arr) => {
    console.log(val , idx , arr);
});

//other array methods

//map
arr.map( (val, idx) => {
    console.log(val , idx);
});

//filter
let newArr = arr.filter( (val) => {
    return val % 2 == 0 ;
});
console.log(newArr);

//reduce
const output = arr.reduce( (res , curr) => {
    return res + curr;
});
console.log(output);