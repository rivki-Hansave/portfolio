import Link from "next/link";
import { Shell } from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell intro={<h1 className="text-4xl leading-tight font-semibold">This page doesn&apos;t exist</h1>}>
      <Link className="button border-ink hover:bg-ink hover:text-white" href="/">Back to the home page</Link>
    </Shell>
  );
}
