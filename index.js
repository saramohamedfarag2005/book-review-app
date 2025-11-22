require("dotenv").config();
const express= require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const books = require("./booksDb");
const auth= require("./auth");
const generalRoutes=require("./general");
const app = express();
const jwt= require("jsonwebtoken");
app.use (express.json());
app.use(cors());

const users= [];
app.use("/",generalRoutes);
app.post("/register",async(req,res)=>{
    const {username,password}= req.body;

    if(!username || !password){return res.status(400).json({message:"Please provide both username and password"})};

    if(users.find(u=>u.username===username)){
        return res.status(409).json({message:"You already exist!"})
    };
    
    const hash= await bcrypt.hash(password , 10);
    users.push({username,passwordHash: hash});
    return res.status(201).json({message:"User registered successfully please login"});
});

app.post("/login",async(req,res)=>{
    const {username,password}= req.body;
  if(!username || !password){return res.status(400).json({message:"Please provide both correct username and password"})};
  const user = users.find(u=>u.username===username);
  if(!user) return res.status(401).json({message:"User does not exist"});

  const ok = await bcrypt.compare(password,user.passwordHash);
  if(!ok) return res.status(401).json({message:"Wrong password"});

  const token = jwt.sign({sub: username},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES || "1h"});
  return res.status(200).json({accessToken:token,type: "Bearer"});

});
app.post("/auth/review/:isbn",auth,(req,res)=>{
    const {isbn}= req.params;
    const {review}=req.body
    const username=req.user.username;
    const book=books[isbn];
    if(!book){
        return res.status(404).json({message:`no book found whith that ${isbn}`})
    }
    if(!review){
        return res.status(400).json({message:"review is required"})
    }
    if(!book.reviews){
        book.reviews={};
    }
    book.reviews[username]=review;
    return res.json({message:"added sucessfuly",review:book.reviews})
    
})

app.delete("/auth/review/:isbn",auth,(req,res)=>{

    const {isbn}=req.params;
    const username= req.user.username;
    const book = books[isbn]
    if(!book ||  !book.reviews){
      return res.status(404).json({message:`no review for the book with ISBN ${isbn}`});
    }
    if(!book.reviews[username]){
      return res.status(404).json({message:`there is nor review made from  ${username}`});
  
    }
    delete book.reviews[username];
    return res.json({message:"Review is deleted",reviews:book.reviews})
  
  });

app.listen(process.env.PORT|| 5000,()=>{console.log(`server working from port ${process.env.PORT|| 5000}`)});