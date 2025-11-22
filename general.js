const { Router } = require("express");
const books = require("./booksDb");
const route= Router();

route.get("/",(req,res)=>{
    res.json(books);
});

route.get("/isbn/:isbn",(req,res)=>{
    const isbn = req.params.isbn;
    const book= books[isbn];
    return res.json(book);  
});

route.get("/author/:author",(req,res)=>{
  const {author}=req.params;

  const results= Object.values(books).filter((b)=>
    (b.author ||"").toLowerCase()===(author ||"").toLowerCase()
    );

  if (results.length === 0){
    return res.status(404).json({ message: `No books found for author ${author}` });
  }
 return res.json(results);
});

route.get("/title/:title",(req,res)=>{
  const {title}= req.params;
  const result = Object.values(books).filter(book=> 
  (book.title || "").toLowerCase() === (title || "").toLowerCase());

    if(result.length===0){
      return res.status(404).json({ message: `No books found for title ${title}` });
    };
    
  return res.json(result);

});

route.get("/review/:isbn",(req,res)=>{
  const isbn = req.params.isbn;

  const book= books[isbn];

  if(!book) return res.status(404).json({ message: `No book review found for this isbn  ${isbn}` });
  return res.json(book.reviews);
});



module.exports= route;
