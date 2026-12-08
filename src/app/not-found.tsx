import Link from "next/link";

export default function NotFound() {
  return (
    <div className="content">
      <div className="empty">That page doesn&rsquo;t exist. <Link href="/">Back to search</Link></div>
    </div>
  );
}
