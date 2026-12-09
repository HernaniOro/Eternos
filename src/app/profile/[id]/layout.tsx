import { profiles } from "@/features/profiles/profiles";

export function generateStaticParams() {
  return profiles.map((p) => ({ id: p.id }));
}

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
