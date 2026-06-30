import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-padded py-20">
      <h1 className="text-4xl font-black text-spruce">Page not found</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-ink/72">
        This page is not part of the prototype yet.
      </p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-spruce px-6 py-3 font-bold text-white">
        Back to home
      </Link>
    </div>
  );
}
