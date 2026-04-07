'use client'
import TableExample from "@/components/table";
import Link from "next/link";


export default function Home() {
  return (
    <>
      <ul>
        <Link href="/facebook">Facebook</Link>
        <li><a href="/instagram">Instagram</a></li>
        <li><a href="/whatsapp">Whatsapp</a></li>
        <TableExample/>
      </ul>
    </>
  );
}
