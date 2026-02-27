const express = require('express') ;
const fs = require('fs') ;
const path = require('path') ;
const http = require('http') ;
const exp = require('constants');





const app = express() ;

app.set('view engine' , 'ejs') ;
app.use(express.json()) ;
app.use(express.urlencoded({extended : true})) ;
app.use(express.static(path.join(__dirname , "public"))) ;


 app.use((err , req , res , next )=>{
            console.log(err.stack) ;
             res.status(500).send("Something Went Wrong !") ;
             console.log("Middleware .")
            next() ;
 })



app.get("/" , (req , res )=>{
                res.render("BackendDevPractice\\views\\index.ejs") ;
})

app.get("/:username", (req , res)=>{
    res.send("Hello " + req.params.username) ;

})






//  const server = http.createServer(function(req  , res){
//      res.end("Server Created .") ;
//  })

//  server.listen(3000) ;






app.listen(3000 , (req , res)=>{
       console.log("Server listening on port 3000 ...")
}) ;




// const express = require('express') ;
// const app = express();

// app.get('/', (req, res) => {
//   res.send('Hello from the server!');
// });

// app.listen(3000, () => {
//   console.log('Server listening on port 3000');
// });