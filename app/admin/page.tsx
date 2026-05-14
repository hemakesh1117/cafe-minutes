"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminClient from "./AdminClient";

export default function AdminPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (isAdmin === "true") {
      setAuthorized(true);
    } else {
      router.push("/login");
    }
  }, []);

  if (!authorized) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white">
        Checking access...
      </main>
    );
  }

  return <AdminClient />;
}