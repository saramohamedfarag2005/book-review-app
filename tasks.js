
const books = require("./booksDb");


function getAllbooks(callback){
    setTimeout(()=>{
        callback(null,books)
    },300)
}
getAllbooks((err,data)=>{
    console.log("task 10")
    console.log(data)
});

function getbookbyISBN(isbn){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{if  (books[isbn]) resolve(books[isbn]);
            else reject ("not found");
        },300)
        
    });
}
getbookbyISBN("1")
.then(d=>{
    console.log("task 11");
    console.log(d);
})
.catch(err=>console.log("task 11 error",err));

function getbookbyAuthor(author){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const list = Object.values(books).filter(b=>
                (b.author||"").toLowerCase()===author.toLowerCase()
                
                );
                if(list.length)resolve(list);
                else reject("not found");


        },300)

    });

}

getbookbyAuthor("Samuel Beckett")
.then(d=>{
    console.log("task 12");
    console.log(d);
})
.catch(err=>console.log("err",err))

function getbookbyTitle(title){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const list = Object.values(books).filter(b=>
                (b.title||"").toLowerCase()===title.toLowerCase()
            );
            if (list.length)resolve(list);
            else reject("not found")

        },300)
    })
}

getbookbyTitle("Fairy tales")
.then((d)=>{
    console.log("task  13");
    console.log(d);
})
.catch(err=>console.log("err",err))