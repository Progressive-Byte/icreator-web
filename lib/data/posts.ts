import { getPost, getPosts } from "@/lib/api";

export async function getLatestPosts(limit = 3) {
  try {
    return await getPosts(limit);
  } catch (error) {
    console.error("Failed to load posts", error);
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  return getPost(slug);
}
