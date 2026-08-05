import mongoose ,{Schema} from "mongoose";
const likeSchema= new Schema({
    likedBy:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    video:{
        type:Schema.Types.ObjectId,
        ref:"Video",
        required:true
    }
},{timestamps:true})


likeSchema.index({likedBy:1,
    video:1},
    {
        unique:true,
        partialFilterExpression:{
            video:{$exists:true}
        },
    })
likeSchema.index({video:1,comment:1},{unique:true,partialFilterExpression:{comment:{$exists:true}}})




const Like = mongoose.model("Like", likeSchema);
export default Like;