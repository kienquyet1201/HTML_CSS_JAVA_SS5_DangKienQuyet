let bookId = [];
let bookName = [];
let quantity1 = [];
let total;
do {
    total = prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?");
} while (total <= 0 || !Number.isInteger(total));
for (let i = 0; i < total; i++) {
    let id;
    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (!id || id.trim() === "");
    bookId.push(id);
    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name || name.trim() === "");
    bookName.push(name);
    let quantity;
    do {
        quantity = prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
    } while (quantity < 0 || !Number.isInteger(quantity));
    quantity1.push(quantity);
}
console.log(`Tổng số loại sách đang kiểm tra: ${bookId.length}`);
let count = 0;
for (let i = 0; i < quantity1.length; i++) {
    if (quantity1[i] <= 5) {
        count++;
    }
}
console.log(`Số sách cần ưu tiên bổ sung (≤5 bản): ${count}`);
console.log("Các mã sách đã hết hàng:");
let found = false;

for (let i = 0; i < quantity1.length; i++) {
    if (quantity1[i] === 0) {
        console.log(bookId[i]);
        found = true;
    }
}
if (!found) {
    console.log("Không có sách nào hết hàng.");
}
console.log("Danh sách chi tiết:");
for (let i = 0; i < bookId.length; i++) {
    console.log(`${i + 1}. Mã: ${bookId[i]} | Tên: ${bookName[i]} | Tồn kho: ${quantity1[i]}`);
}