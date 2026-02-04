let bookIds = [];
let bookNames = [];
let bookCategories = [];
let stockQuantities = [];

let totalBookTypes;
do {
    totalBookTypes = +prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?");
} while (totalBookTypes <= 0 || !Number.isInteger(totalBookTypes));

for (let i = 0; i < totalBookTypes; i++) {
    let id;
    let isDuplicate;
    do {
        isDuplicate = false;
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);

        for (let j = 0; j < bookIds.length; j++) {
            if (bookIds[j] === id) {
                console.log("Mã sách đã tồn tại!");
                isDuplicate = true;
                break;
            }
        }
    } while (!id || id.trim() === "" || isDuplicate);
    
    bookIds.push(id);

    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name || name.trim() === "");
    readerNames.push(name);
    bookNames.push(name);

    let category;
    do {
        category = prompt(`Nhập thể loại sách thứ ${i + 1}:`);
    } while (!category || category.trim() === "");
    bookCategories.push(category);

    let quantity;
    do {
        quantity = +prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`);
    } while (quantity < 0 || !Number.isInteger(quantity));
    stockQuantities.push(quantity);
}