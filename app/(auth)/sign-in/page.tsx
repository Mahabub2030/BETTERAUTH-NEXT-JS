import { SignInForm } from "@/components/sing-in";
import { authIsNotRequired } from "@/lib/auth-utils";

export default async function SingInpage() {
  await authIsNotRequired();
  return <SignInForm />;
}
