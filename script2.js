//Control Flow - Control Structures
// Selection/Conditio/Decision เลือกทำงาน คือ ต้องพิสูจน์เงื่อนไขก่อนทำงาน
// if, else
//พิสูจน์ครั้งเดียว
let a = 20;
if (a > 10) {
    console.log("WOW.....");
}

// if, else if, switch
//พิสูจน์หลายครั้ง
let b = 55
if (b % 10 >= 5) {
    console.log("WOW.........");
} else {
    console.log("WOW........ WOW");
}
// if, else if, switch
let c = 10
if (c > 10) {
    console.log("c > 10");
} else if (c < 10) {
    console.log("c < 10");
} else {
    console.log("c = 10");  
}


let d = 1115
switch(d){
    case 191 :
      console.log("โทรหารตำรวจ");
        break;
    case 1112 :
        console.log("โทรสั่ง Pizza");
        break;
    case 1115 :
        console.log("โทรสั่ง KFC");
        break;
    case 1170 :
        console.log("โทรหา จส.100");
    default:
        console.log("ไม่รู้จะโทรหาใคร");
}


//---------------------------------------------------------//

