import mongoose from "mongoose";

const booksSchema = new mongoose.Schema({
    ibsn : {
        type : String,
    },
    bktitle : {
        type: String,
    },
    author :{
        type: String,
    },
    yop : {
        type : String,
    },
    publisher : {
        type : String,
    },
    img : {
        type : String,
        default : "https://catholicworker.org/wp-content/uploads/2023/05/NO-BOOK-COVER-1-scaled.jpg",
    }
})

const Book = mongoose.model("Book", booksSchema)

export default Book