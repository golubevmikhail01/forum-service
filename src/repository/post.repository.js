import Post from "../models/post.model.js";

export const createPost = async (postData) => Post.create(postData);

export const findPostById = async (id) => Post.findById(id).exec();

export const deletePostById = async (id) => Post.findByIdAndDelete(id).exec();