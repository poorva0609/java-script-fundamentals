//JS id dynamically typed
console.log("HII!!!!");
console.log("Poorva");
//declaring variables
age = 20;
console.log(age);

//var - variabe can be re declared and updated.. a global scope variable
//let - variable can be updated but not re declared.. a block scope variable  (mostly used)
//const - variable can not be updated and re declared.. a block scope variable

//creating object
const student = {
    name : "Poorva",
    //age :20,
    cgpa : 9.6,
};
console.log(student);

//single-line comment
/*multi-line
comment*/

//conditional statemnets are used to implement some condition in a code
let ageOfPerson = 18;
if(ageOfPerson >= 18){
    console.log("You are eligible to vote");
}
else{
    console.log("You are not eleigible");
}
console.log(ageOfPerson);

let mode = "dark";
let colour;
if(mode == "dark"){
    colour = "black";
}
else if(mode == "light"){
    colour == "white";
}
else{
    colour == "random";
}
console.log(colour);

//switch statement
const expression = "papaya";
switch("papaya"){
    case "oranges":
        console.log("these are oranges");
    case "papaya":
        console.log("these are papayas");
    break;

    default:
        console.log("not a valif fruit");
}

//for of loop
let str = "POORVA";
for(let val of str){
    console.log(val);
}

//for in loop
const s = {
    name : "Poorva",
    age : 20,
    cgpa : 9.2,
};
for(let val in s){
    console.log(val);
}

