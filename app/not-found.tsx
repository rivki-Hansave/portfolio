import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24">
      <h1 className="text-5xl font-bold">This page doesn&apos;t exist</h1>
      <p className="mt-6">
        <Link className="button hover:bg-turquoise" href="/">Back to the home page</Link>
      </p>
    </section>
  );
}
