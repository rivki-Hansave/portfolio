import Link from "next/link";
import { Shell } from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell
      intro={
        <>
          <h1 className="text-5xl leading-tight sm:text-7xl">This page doesn&apos;t exist</h1>
          <Link className="button mt-10" href="/">Back to the home page</Link>
        </>
      }
    />
  );
}
