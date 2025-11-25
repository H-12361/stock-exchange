const{model}= require("mongoose");
// const{Schema}=require("../schema/HoldingSchema");
const { HoldingSchema } = require("../schema/HoldingSchema");
// creating model
const HoldingModel=  model("holding",HoldingSchema);//"here double "hol" data mongoose convert  prural and this is your collection name "

module.exports={HoldingModel};