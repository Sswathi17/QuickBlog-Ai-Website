import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    blog : {type:mongoose.Schema.Types.ObjectId, ref:"Blog", required:true},
    name :{type:String, required:true},
    content :{type:String, required:true},
    isApproved:{type:Boolean, default:true},  // ✅ Changed to true for auto-approval
},{timestamps:true});

const Comment = mongoose.model('comment', commentSchema);

export default Comment;