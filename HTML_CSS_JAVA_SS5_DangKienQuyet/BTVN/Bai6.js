let cardIds = [];
let readerNames = [];
let borrowedBooks = [];
let overdueDays = [];
let totalReaders;

do {
    totalReaders = +prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?");
} while (totalReaders <= 0 || !Number.isInteger(totalReaders));

for (let i = 0; i < totalReaders; i++) {
    let id;
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);
        if (!id || id.trim() === "") continue;
        for (let j = 0; j < cardIds.length; j++) {
            if (cardIds[j] === id) {
                console.log("Mã thẻ đã tồn tại, vui lòng nhập lại!");
                isDuplicate = true;
                break;
            }
        }
    } while (!id || id.trim() === "" || isDuplicate);
    
    cardIds.push(id);

    let name;
    do {
        name = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`);
    } while (!name || name.trim() === "");
    readerNames.push(name);

    let books;
    do {
        books = prompt(`Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):`);
    } while (!books || books.trim() === "");
    borrowedBooks.push(books);

    let days;
    do {
        days = +prompt(`Nhập số ngày quá hạn:`); 
    } while (days < 0 || !Number.isInteger(days));
    overdueDays.push(days);
}

let count10Days = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        count10Days++;
    }
}
console.log(`Tổng số bạn đọc quá hạn ≥ 10 ngày: ${count10Days} người`);

console.log("Các bạn đọc đang mượn cả sách JS* và PYT*:");
let foundBoth = false;
for (let i = 0; i < borrowedBooks.length; i++) {
    let bookList = borrowedBooks[i].toUpperCase();
    if (bookList.includes("JS") && bookList.includes("PYT")) {
        console.log(cardIds[i]);
        foundBoth = true;
    }
}
if (!foundBoth) {
    console.log("Không có bạn đọc nào mượn cả hai loại sách.");
}

let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[maxIndex]) {
        maxIndex = i;
    }
}
console.log(`Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[maxIndex]} (${overdueDays[maxIndex]} ngày)`);

let count7Days = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        count7Days++;
    }
}

if (count7Days === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7Days <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}