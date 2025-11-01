var express = require("express")
var router = express.Router();
var todomodel = require("./todo.model");

// console.log(todomodel.schema.obj)

router.get("/alltodos",(req,res) => {
    todomodel.find().then((data) => {
        res.send(data)
    })
})
router.get("/todobyID/:id",(req,res) => {
    todomodel.findById(req.params.id)
    .then((data) => {res.send(data)})
    .catch(err => {res.send({ msg:err.message })})
})
router.post("/addnewtodo",(req,res) => {
    console.log(req.body)
    var newTodo = new todomodel({...req.body,timestamp:Date.now()})
    newTodo.save();
    console.log(newTodo)
    res.send("check post")
})
router.delete("/deletetodobyId/:id",(req,res) => {
    todomodel.findByIdAndDelete(req.params.id)
    .then(() => {
        res.send({ msg:"Deletion is completed"})})
    .catch(() => {
        res.send({ msg:"Deletion got stuck"})})
    // console.log(todoId)
})
router.put("/updatetodobyId/:id",(req,res) => {
    console.log(req.params)
    console.log(req.body)

    const updatedData = {...req.body};
    delete updatedData._id;

    todomodel.findByIdAndUpdate(req.params.id,updatedData,{new:true})
    .then(() => {
        res.send(200)
    })
    .catch(() => {
        res.send({ msg:"Deletion got stuck"})
    })
    console.log("updated line")
})

module.exports = router;