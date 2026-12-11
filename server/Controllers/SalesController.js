import Transection from "../Models/Sales.js";
const createTransection=async(req,res)=>{
  try{
    const data=await Transection.create(req.body);
    res.status(201).json({
      data:data,
      message:"Transection created successfully"
    })
  }catch(error){
    console.log(error);
    res.status(401).json({
      data:data,
      message:"Error while create Transection"
    })
  }
}
const GetAllTransection=async(req,res)=>{
  try{
    const data=await Transection.find();
    res.status(201).json({
      data:data,
      message:"Transection Fetched successfully"
    })
    if (!data) {
  return res.status(404).json({
    message: "Transaction not found"
  });
}
  }catch(error){
    console.log(error);
   res.status(400).json({
  message: "Error creating transaction",
  error: error.message
});
  }
}
const GetAllTransectionByID=async(req,res)=>{
  try{
    const data=await Transection.findById(req.params.id);
    res.status(201).json({
      data:data,
      message:"Transection Fetched successfully By Id"
    })
    if (!data) {
  return res.status(404).json({
    message: "Transaction not found"
  });
}
  }catch(error){
    console.log(error);
    res.status(400).json({
  message: "Error creating transaction",
  error: error.message
});
  }
}
const DeleteTransection=async(req,res)=>{
  try{
    const data=await Transection.findByIdAndDelete(req.params.id);
    res.status(200).json({
      data:data,
      message:"Transection Delete successfully By Id"
    })
  }catch(error){
    console.log(error);
    res.status(400).json({
      message:"Error while Fetched Delete the transection By Id"
    })
  }
}
const UpdateTransection=async(req,res)=>{
  try{
    const data=await Transection.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json({
      data:data,
      message:"Transection Update successfully By Id"
    })
  }catch(error){
    console.log(error);
    res.status(400).json({
      message:"Error while Fetched Update the transection By Id"
    })
  }
}
export {createTransection,GetAllTransection,GetAllTransectionByID,DeleteTransection,UpdateTransection};