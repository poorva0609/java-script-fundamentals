//normal function
function sum(a,b){
    console.log(a+b);
    return a+b;
}
sum(1,2);

//arrow function
const sum2 = (a,b) => {
    console.log(a+b);
    return a+b;
}
sum2(1,2);

//count the number of vowels using normal function
function vowels(str){
let count = 0;
for(let i of str){
    if(i == "a" || i == "e" || i =="i" || i=="o" || i == "u"){
        count++;
    }
  }
  console.log(count);
}
vowels("Poorva");