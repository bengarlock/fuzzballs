import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import LoginForm from "@/app/admin/login/LoginForm";
import {AUTH_COOKIE_NAME, checkAdminToken} from "@/app/api/admin-auth";

const NOTICES = {
    forbidden: "You're signed in with an account that doesn't have admin access.",
    unavailable: "Your sign-in couldn't be checked. Please try again.",
};

export default async function LoginPage() {
    const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
    const result = await checkAdminToken(token);
    if (result === "admin") redirect("/admin");

    return <LoginForm notice={NOTICES[result] ?? ""}/>;
}
