//creating array
let num = [1 , 2 , 3 , 4 , 5];
console.log(num);
console.log(num.length);

console.log(num[0] = 66);

//looping over an array
let marks = [99, 92, 93, 94];
for(let i = 0; i<marks.length; i++){
    console.log(marks[i]);
}

//for of loop in array
for(let i of marks){
 console.log(i);
}

//for in loop
for(let i in marks){
 console.log(i);
}

//array methods
console.log(marks.push(23));
console.log(marks.pop());
console.log(marks.toString());
console.log(marks.unshift(2));
console.log(marks.shift());
console.log(marks.slice(1,3));
console.log(marks.splice(1, 1, 101, 102));