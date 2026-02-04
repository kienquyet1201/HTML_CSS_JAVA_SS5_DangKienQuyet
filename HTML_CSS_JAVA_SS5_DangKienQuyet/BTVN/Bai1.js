let book = []
let number
do{
    number = +prompt("Bạn muốn trả bao nhiêu cuốn sách ? (số nguyên dương)")
}while(number<=0 || !Number.isInteger(number))
for(let i = 1;i<=number;i++){
    let bookName = prompt(`Nhập cuốn sách thứ ${i}`)
    book.push(bookName)
}
console.log(`Tổng số sách đã được trả: ${number}`);
console.log("Danh sách đã được trả");
for(let j=0;j<book.length;j++){
    console.log(`${j+1}.${book[j]}`);
    
}

