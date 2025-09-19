"use server";

import { Post } from "@/lib/models/post";
import { connectToDB } from "@/lib/utils/db/connectToDB";

export async function addPost(formData) {
  const { title, markdownArticle } = Object.fromEntries(formData);

  try {
    await connectToDB();
    const newPost = new Post({ title, markdownArticle });

    const savedPost = await newPost.save();

    return { success: true, slug: savedPost.slug };
  } catch (error) {
    console.error("Error saving post", error);
    throw new Error("Failed to save post");
  }
}
