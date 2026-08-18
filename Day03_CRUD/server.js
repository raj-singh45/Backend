const express = require("express") ; 
const app = express() ; 

let users=[] ; 

app.post("/create",(req,res)=>{
    let body = req.body ; 
    users.push(body) ; 
    res.send("data post succesfully from frontend")
})

app.get("/",(req,res)=>{
  
   res.send(users) ; 

})


let port =  3000 ; 
app.listen(port, (req,res)=>{
    console.log(`app listening at server ${port}`)
})