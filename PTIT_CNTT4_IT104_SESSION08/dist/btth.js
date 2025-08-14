"use strict";
// buoc 1 : tao lop book 
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
// buoc 2 : tao lop thu vien
class Lirary {
    constructor() {
        // tao mang chua sach trong thu vien
        this.books = [];
    }
    // dinh nghia cac phuong thuc
    //1 them sach vao thu vien
    addBook(book) {
        this.books.push(book);
    }
    //2 tim sach theo id(neu co tra ve sach , ko co undefined)
    getBookById(id) {
        return this.books.find(item => item.id === id);
    }
    //3, xoa khoi danh sach thu vien theo id
    removeBookById(id) {
        let index = this.books.findIndex(item => item.id === id);
        if (index == -1) {
            console.log("Khong co sach");
        }
        else {
            let confirmDelete = confirm(`Ban co muon xoa sach :${this.books[index].name}`);
            if (confirmDelete) {
                this.books.splice(index, 1);
            }
        }
    }
    //4, cap nhat thong tin sach
    updateBook(id, new_book) {
        const bookIndex = this.books.findIndex(item => item.id === id);
        if (bookIndex == -1) {
            console.log("Khong co sach trong thu vien");
        }
        else {
            let confirmUpdate = confirm(`ban co muon sua thong tin sach:${this.books[bookIndex]}`);
            if (confirmUpdate) {
                this.books[bookIndex] = new_book;
                console.log("update thong tin moi thong cong");
            }
        }
    }
    // 5,lay tat sach trong thu vien
    //6, tim sach theo ten hoac tac gia
    findBooksByTitleOrAuthor(searchTerm) {
        return this.books.filter(item => item.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
            item.author.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()));
    }
}
// buoc 3 : viet cac ham trien khai ung dung
