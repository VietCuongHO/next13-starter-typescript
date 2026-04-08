"use client";
import TableExample from "@/components/table";
import { API_ROUTES } from "@/constants/api";
import { fetchBlogData } from "@/services";
import Link from "next/link";
import { useEffect, useState } from "react";
import useSWR from "swr";

export default function Home() {
  const configSWR = {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  };
  const {
    data: blogs,
    error,
    isLoading,
  } = useSWR(API_ROUTES.BLOG, fetchBlogData, configSWR);

  return (
    <>
      {/* <ul>
        <Link href="/facebook">Facebook</Link>
        <Link href="/instagram">Instagram</Link>
        <Link href="/whatsapp">Whatsapp</Link>
      </ul> */}
      <TableExample blogs={blogs} />
    </>
  );
}
