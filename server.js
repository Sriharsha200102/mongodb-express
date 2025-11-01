var express = require('express') // imp
var app = express()//imp
const CORS = require('cors');//imp
var todomodel = require("./todo.model");
var todorouter = require("./todo.route")
var bodyParser = require("body-parser")


var mongoose = require('mongoose');
mongoose.connect("mongodb+srv://Faang:hello123@cluster0.qs54qnc.mongodb.net/sample_mflix?appName=Cluster0")

app.use(bodyParser.urlencoded({extended:false}))
app.use(bodyParser.json())
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(CORS())

app.use(express.static(__dirname));

app.use('/todos',todorouter)

app.listen(3500,() => console.log("running server on 3500"))

// var todolistSchema = new mongoose.Schema({
//     title:String,
//     status:String,
//     category:String
// })


// var todomodel = mongoose.model("todolist",todolistSchema)    



// app.post("/addtodo", (req, res) => {
//         const newTodo = new todomodel(req.body)
//         newTodo.save()
//         .then((data)=>(
//             res.send(data)
//         ))
//     .catch ((err)=>{
//         res.status(500).send(err)
//     })
// })