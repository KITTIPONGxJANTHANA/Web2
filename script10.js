//Function: Definition parameter
function funA(a,b,c,d = 100, e =200){
    console.log(a + b + c + d + e);
}

funA(10, 20, 30); // d = 100, e = 200
funA(10, 20, 30, 40); // d = 40, e = 200
funA(10, 20, 30, 40, 50); // d