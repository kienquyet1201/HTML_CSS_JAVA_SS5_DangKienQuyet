let bookId = [];
let bookName = [];
let bookStatus = [];

let n = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));
for (let i = 0; i < n; i++) {
    let id = prompt("Mã sách:");
    let name = prompt("Tên sách:");

    let status = parseInt(prompt(
        `Chọn tình trạng (1–3) 
        1. Hỏng nhẹ
        2. Hỏng nặng
        3. Cần sửa gấp`
    ));
    switch (status) {
        case 1: 
            status = "Hỏng nhẹ"; 
        break;
       
        case 2: 
            status = "Hỏng nặng"; 
        break;
       
        case 3: 
            status = "Cần sửa gấp"; 
        break;
       
        default: 
            status = "Không xác định";
        break;
    }

    bookId.push(id);
    bookName.push(name);
    bookStatus.push(status);
}

console.log("Danh sách ban đầu:");
for (let i = 0; i < bookId.length; i++) {
    console.log(` ${i + 1}. - ${bookId[i]} - ${bookName[i]} - ${bookStatus[i]} `);
}

let choice = parseInt(prompt(` 
    Chọn
    1. Sửa tình trạng sách
    2. Xóa sách
    0. Kết thúc
`));

if (choice === 1) {
    let editId = prompt("Nhập mã sách cần sửa:");
    for (let i = 0; i < bookId.length; i++) {
        if (bookId[i] === editId) {

            let statusNew = parseInt(prompt(`
                Chọn tình trạng mới (1–5):
                1. Hỏng nhẹ
                2. Hỏng nặng
                3. Cần sửa gấp
                4. Đã sửa xong
                5. Loại bỏ
            `));

            switch (statusNew) {
                case 1: 
                    bookStatus[i] = "Hỏng nhẹ"; 
                break;
                case 2: 
                    bookStatus[i] = "Hỏng nặng"; 
                break;
                case 3:     
                    bookStatus[i] = "Cần sửa gấp"; 
                break;
                case 4: 
                    bookStatus[i] = "Đã sửa xong";
                break;
                case 5: 
                    bookStatus[i] = "Loại bỏ"; 
                break;
            }
            break;
        }
    }
}

if (choice === 2) {
    let deleteId = prompt("Nhập mã sách cần xóa:");

    for (let i = 0; i < bookId.length; i++) {
        if (bookId[i] === deleteId) {
            bookId.splice(i, 1);
            bookName.splice(i, 1);
            bookStatus.splice(i, 1);
            break;
        }
    }
}
console.log("Danh sách cuối:");
for (let i = 0; i < bookId.length; i++) {
    console.log(`${i + 1}. - ${bookId[i]} - ${bookName[i]} - ${bookStatus[i]}`);
}