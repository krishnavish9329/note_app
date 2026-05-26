import mongoose from "mongoose"

const NoteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxLength:100
    },
    content: {
        type: String,
        required: true,
        maxLength: 2000
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updateAt: {
        type: Date,
        default: Date.now
    } 
},{
    timestamps: true
});
export default mongoose.models.Note || mongoose.model("Note", NoteSchema)
