const{model}= require("mongoose");

const{OrderSchema}=require("../schema/OrderSchema");



//creating model

const OrderModel= new model(order,OrderSchema);
module.exports(OrderModel);