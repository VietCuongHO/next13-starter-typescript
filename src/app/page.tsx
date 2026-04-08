"use client";
import TableExample from "@/components/table";
import { fetchBlogData } from "@/services";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [blogsData, setBlogsData] = useState({});

  useEffect(() => {
    (async () => {
      const blogData = await fetchBlogData();
      console.log(blogData, "1");

      setBlogsData(blogData);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  console.log("2");
  return (
    <>
      <ul>
        <Link href="/facebook">Facebook</Link>
        <Link href="/instagram">Instagram</Link>
        <Link href="/whatsapp">Whatsapp</Link>
        <TableExample />
      </ul>
    </>
  );
}
