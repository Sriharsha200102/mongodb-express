var mongoose = require("mongoose");

var todoschema = mongoose.Schema({
    title:String,
    status:String,
    category:String,
    timestamp:Date
})

var todosmodel = mongoose.model("todolist",todoschema);
module.exports = todosmodel;