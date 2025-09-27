class Novel{
    constructor(Title,Author){
        this.Title = Title
        this.Author = Author
    }
    getAuthor(){
        return this.Author
    }
}
const novel1 = new Novel("In The beginning", " Danny Dang")
console.log("Author is :", novel1.getAuthor())