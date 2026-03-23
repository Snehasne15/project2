
function generatePassword(length,includeLowercase,includeUppercase,includeNumbers,includeSymbols){


const lowercasechars='abcdefghijklmnopqrstuvwxyz';
const uppercasechars='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 const numberchars='0123456789'
 const symbolschars=`!@#$%^&*()_+-=`;

let allowedchars="";
let password = "";


allowedchars +=includeLowercase ? lowercasechars:"";
allowedchars +=includeUppercase ? uppercasechars:"";
allowedchars +=includeNumbers ? numberchars:"";
allowedchars +=includeSymbols ? symbolschars:"";


if(length<=0){
    return `(password length must be at least 1)`;
}
if(allowedchars==0){
     return(`At least 1 set of character needs to be selected`);
 }

 for( let i=0; i<length; i++){
 const randomIndex=Math.floor(Math.random()* allowedchars.length);
 password+=allowedchars[randomIndex];
 }

return password;

}

const passwordlength=12;
const includeLowercase =true;
const includeUppercase =true;
const includeNumbers =true;
const includeSymbols =false;

const password = generatePassword(passwordlength,
                                 includeLowercase,
                                includeUppercase,
                                includeNumbers,
                                 includeSymbols);

console.log(`Generated password: ${password}`);

