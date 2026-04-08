import { API_ROUTES } from "@/constants/api";
import { toast } from "react-toastify";

export async function fetchBlogData() {
  const url = API_ROUTES.BLOG;
  try {
    const res = await fetch(url);
    const sortRes = res.json().then((data) => {
      return data.sort((a: any, b: any) => b?.id - a?.id);
    });
    return sortRes;
  } catch (err) {
    return err;
  }
}

export async function addNewBlog(payload: Omit<IBlog, "id">) {
  try {
    const url = API_ROUTES.BLOG;

    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(payload),
    });
    toast.success("Created new blogs sucessfully...");

    return res;
  } catch (err) {
    toast.error(`${err}`);
    return err;
  }
}

export async function getBlogById(id: string) {
  const url = API_ROUTES.GET_BLOG_BY_ID.replace(":id", `${id}`);
  try {
    const res = await fetch(url);
    return res.json();
  } catch (err) {
    return err;
  }
}

export async function deleteBlogById(id: string) {
  const url = API_ROUTES.GET_BLOG_BY_ID.replace(":id", `${id}`);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "DELETE",
    });
    return res.json();
  } catch (err) {
    return err;
  }
}

export async function updateBlogById(id: number, payload: Omit<IBlog, "id">) {
  const url = API_ROUTES.GET_BLOG_BY_ID.replace(":id", `${id}`);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      method: "PUT",
    });
    return res.json();
  } catch (err) {
    return err;
  }
}
