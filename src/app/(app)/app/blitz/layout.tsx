import { redirectIfStudentPaywalled } from "@/lib/paywall";

export default async function BlitzLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await redirectIfStudentPaywalled();
  return children;
}