import AuthForm from "@/components/AuthForm";

export const metadata = { title: "ورود" };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
