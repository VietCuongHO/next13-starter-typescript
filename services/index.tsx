import { API_ROUTES } from "@/constants/api";

export async function fetchBlogData() {
  const url = API_ROUTES.BLOG;
  try {
    const res = await fetch(url);
    return res.json();
  } catch (err) {
    return err
  }
}
