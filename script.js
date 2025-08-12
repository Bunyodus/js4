let son = +prompt("Son Kiriting : ");

for (let i = 0; i < son; i++) {
    let tort = "";
    for (let j = 0; j < son; j++) {
        if (i === 0 || j === 0 || i === son - 1 || j === son - 1 || i === j || i + j === son - 1) {
            tort += "X ";
        } else {
            tort += "  ";
        }
    }
    console.log(tort);
}