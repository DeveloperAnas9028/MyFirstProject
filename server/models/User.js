import mongoose from "mongoose"

const userSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

email:{
type:String,
required:true,
unique:true
},

password:{
type:String,
required:true
},

role:{
type:String,
enum:["user","admin"],
default:"user"
},

cart: [
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    quantity: { type: Number, default: 1 },
    size: { type: String, required: false }
  }
]

},{timestamps:true})

export default mongoose.model("User",userSchema)
// module.exports = mongoose.model("User",userSchema)
// export default User