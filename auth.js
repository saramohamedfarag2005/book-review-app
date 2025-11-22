const jwt= require("jsonwebtoken");

function auth(req,res,next){
    const hdr = req.headers.authorization || "";
    const [type,token]= hdr.split(" ");

    if(type !=="Bearer"|| !token) return res.status(401).json({message: "Error!"});

    jwt.verify(token,process.env.JWT_SECRET,(err,payload)=>{
        if (err) return res.status(401).json({message:"Invalid token or expired token"});

        req.user= {username:payload.sub};

        next();
    })

};

module.exports= auth;