
//No Parameter Have Return
function noParameterHaveReturn() {
    console.log('Wow Wow Wow')

    return "Hello World";
}

console.log(noParameterHaveReturn())


// Have Parameter Have Return

function haveParameterHaveReturn(w, l) {
    console.log(`${w} * ${l}`);
    return w + l;
}

console.log(`พื้นที่สี่เหลี่ยมกว่วง 100 ยาว 50 มีพื้นที่ ${haveParameterHaveReturn(100 , 50)}`);