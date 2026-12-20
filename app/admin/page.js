import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import AdminPanel from "@/app/admin/AdminPanel";
import {AUTH_COOKIE_NAME, checkAdminToken} from "@/app/api/admin-auth";

export default async function AdminPage() {
    const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
    if (await checkAdminToken(token) !== "admin") redirect("/admin/login");

    return <AdminPanel/>;
}
