// Arrow functions
// กรณีมี 1 พารามิเตอร์
const dtiA = youname => {
    console.log(`สวัสดี ${youname}`);
}


// กระฃณีคำสังการทำงานเดียว และไม่มี return ไม่ต้องอยู่ใน {} ก๋ได้
const dtiB = youname => console.log(`สวัสดี ${youname}`);


// กระฃณีคำสังการทำงานเดียว และเป็น return 
// ไม่ต้องอยู่ใน {} ก๋ได้ 
const dtiC = radius =>  {3.14 * radius * radius}

const dtiD = radius => 3.14 * radius * radius