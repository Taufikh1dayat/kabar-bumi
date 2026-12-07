import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/security/adminAuth";
import { listAllCasesForAdmin } from "@/lib/services/caseService";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata = {
  title: "Dasbor Pengurus & Advokasi | KABAR BUMI",
  description:
    "Panel internal pengurus KABAR BUMI untuk memverifikasi dan mendampingi laporan kasus buruh migran.",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const initialCases = await listAllCasesForAdmin();

  return <AdminDashboardClient user={session} initialCases={initialCases} />;
}
