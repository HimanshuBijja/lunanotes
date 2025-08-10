import mongoose from "mongoose";
import { arrayBuffer } from "stream/consumers";

// schema model export

const CommentSchema = new mongoose.Schema({
    userid: {
        type: String,
        required: true,
    },
    blogid: {
        type: String,
        required: true,
    },
    comment: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})




const userSchema = new mongoose.Schema({
    blog_id: {
        type: [String],
        required: true,
    },
    followers: {
        type: [String],
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    bio: {
        type: String,
        required: true,
    },
    about: {
        type: String,
        required: true,
    },
    comments: {
        type: [String],
        required: true,
    },
    bookmarks: {
        type: [String],
        required: true,
    },
    drafts: {
        type: [String],
        required: true,
    },
    recentViews: {
        type: [String],
        required: true,
    },
});

const blogSchema = new mongoose.Schema({
    id: {
        type: String,
        default: mongoose.Types.ObjectId,
    },
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
        required: false,
    },
    tags: {
        type: [String],
        required : true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    onlyFollower: {
        type: Boolean,
        default: false,
    },
    likes: {
        type: [String],
        default: [],
    },
    comments: {
        type: [CommentSchema],
        default: [],
    },
    bookmarks: {
        type: [String],
        default: [],
    },
    
})


const User = mongoose.model("User", userSchema);
const Blog = mongoose.model("Blog", blogSchema);

export default User;

