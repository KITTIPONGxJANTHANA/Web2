//Function คือ การทำงานหนึง จะไม่ทำงานจนกว่าจะเรียกใช้ call function
//Function มี 4 ประเภท

//No Parameter No Return
function noParameterNoReturn() {
    console.log("No Parameter No Return");
}
noParameterNoReturn()



//Have Parameter No Return
function haveParameterNoReturn(a, b) {
    console.log(`${a} + ${b}`);
}
haveParameterNoReturn(10, 20)   //argument คือ ค่าที่ส่งไปให้ parameter
haveParameterNoReturn(100, 200)
