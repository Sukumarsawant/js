 const readline = require('readline-sync');
 const userName = readline.question('whats u r name');
 console.log(`${userName} dumass`);
function printname(name) {console.log(name);}
 const age = readline.question('your age ?');
 const ageNum = Number(age);
 if(!isNaN(ageNum))
{printname(ageNum+1);console.log(ageNum);}
 else console.log(ageNum);

let name = "Sukumar";
// var age = 18;
// const year = 2005;
// console.log(`${name} is ${age} years old born in ${age}`);


//part 2-
// let username = "Prakash";
// let age = 99;
// let multilineMessage = `My name is ${username}.
// I am ${age} years old.
// I love to code, eat, and sing.`;
// console.log(multilineMessage);