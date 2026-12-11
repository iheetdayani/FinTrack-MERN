import mongoose from "mongoose";
const connectDb=async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected Successfully");
  }catch(error){
    console.log(error);
    console.log("Error while connect Database");
  }
}
export default connectDb;