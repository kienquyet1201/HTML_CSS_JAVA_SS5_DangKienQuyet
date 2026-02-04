let book =[]
let number
let count = 0
do{
    number = +prompt( "Hôm nay có bao nhiêu cuốn sách bị trả muộn? ")
}while(number <=0 || !Number.isInteger(number))
    for (let i = 1; i <= number; i++) {
        let bookName = prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i}`)
        book.push(bookName)
    }
    console.log(`Tổng số sách bị trả muộn: ${number}`);
    console.log("Danh sách sách bị trả muộn:");
    for (let j = 0; j < book.length; j++) {
        console.log(`${j+1}. ${book[j]}`);
        if(book[j].length>20){
            count++ 
        }  
    }
    console.log(`Số lượng sách có tên dài hơn 20 ký tự: ${count}`);  
    
    
