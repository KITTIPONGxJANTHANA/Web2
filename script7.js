//Expression Function

//anonymous function
const anonymousFunction = function() {
    console.log(`Hi...`); console.log(`Heyy...`);
};


let a = function(n1, n2) {
    return n1 + n2;
}


anonymousFunction();
console.log(a(10, 20));

console.log('----------------------------------------------------------');
//arrow function

const arrowFunction = () => {
    console.log(`Hi...`); console.log(`Heyy...`);
}

arrowFunction();
let b = (n1, n2) => {
    return n1 + n2;
}
console.log(a(210, 20));