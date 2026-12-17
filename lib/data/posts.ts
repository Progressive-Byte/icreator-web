import { getPost, getPosts, isApiUnavailable } from "@/lib/api";

export async function getLatestPosts(limit = 3) {
  try {
    return await getPosts(limit);
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; showing no posts.");
    } else {
      console.error("Failed to load posts", error);
    }
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  return getPost(slug);
}
