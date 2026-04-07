'use client'
import { useRouter } from "next/navigation";

export default function Facebook() {
  const router = useRouter();
  const handleBack = () => {
    return router.push('/')
  };
  return (
    <>
      Facebook page
      <button onClick={handleBack}>Back button</button>
    </>
  );
}
