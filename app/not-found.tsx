import Link from "next/link";
import { Shell } from "@/components/Shell";
import { T } from "@/components/T";

export default function NotFound() {
  return (
    <Shell intro={<h1 className="text-4xl leading-tight font-semibold"><T>{"This page doesn't exist"}</T></h1>}>
      <Link className="button border-ink hover:bg-ink hover:text-white" href="/"><T>Back to the home page</T></Link>
    </Shell>
  );
}
