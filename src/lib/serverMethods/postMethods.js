import { Post } from "../models/post";
import { connectToDB } from "../utils/db/connectToDB";

export async function getPosts() {
  try {
    await connectToDB();

    const posts = await Post.find();

    return posts;
  } catch (error) {
    console.error("Error getting posts", error);
    throw new Error("Failed to get posts");
  }
}

export async function getPost(slug) {
  try {
    await connectToDB();

    const post = await Post.findOne({ slug });

    return post;
  } catch (error) {
    console.error("Error getting post", error);
    throw new Error("Failed to get post");
  }
}
