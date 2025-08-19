//break, continue ใน loop

console.log('----------------------------------------------------------');
for (let a = 1; a <= 5; a++) {
    if (a === 3) {
       break
    }
    console.log(`${a} SAU`);
}
console.log('----------------------------------------------------------');
for (let a= 1; a <= 5; a++) {
    if (a === 3) {
       continue
    }
    console.log(`${a} SAU`);
}