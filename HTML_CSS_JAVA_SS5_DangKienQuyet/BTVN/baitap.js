let chose
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
do{
    chose = +prompt(`
            THƯ VIỆN KHOA HỌC 
            1. Xem danh sách 
            2. Nhập danh mới 
            3. Mượn sách
            4. Sửa tên sách
            5. Sắp xếp sách theo tên
            0. Thoát
        `)
        switch(chose){
            case 0 :
                console.log("Thoát chương trình");
                break
            case 1 :
                console.log("Xem danh sách");
                for (let i = 0; i < books.length; i++) {
                    console.log(`Danh sách thứ ${i} có tên là ${books[i]}`);
                }
                break
            case 2 :
                console.log("Thêm sách");
                let newbook = prompt("Nhập tên sách mới")
                if(books.includes(newbook)){
                    alert("Sách đã tồn tại");
                }else{
                    books.push(newbook)
                    alert("Thêm sách thành công!")
                }
                break
            case 3 :
                console.log("Thoát chương trình");
                let booksNmae = prompt("Nhập tên sách muốn mượn")
                let check = books.indexOf(booksNmae)
                if(check == -1){
                    console.log("Không tồn tại sách");
                }else{
                    console.log(`Đã cho mượn sách ${books[check]}`);
                    books.splice(check,1)
                    
                }
                break
            case 4 :
                console.log("Thoát chương trình");
                let updatebook = prompt("Mời nhập tên sách cần sửa")
                let index = books.indexOf(updatebook)
                if(index == -1){
                    console.log(`Sách ${books.index} không tồn tại`);
                }else{
                    let newbook1 = prompt("Nhập tên sách mới")
                    books[index] = newbook1
                }
                break
            case 5 :
                console.log("Thoát chương trình");
                break
                
        }
}while(chose != 0)