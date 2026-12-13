import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="quiet-error">
      <p className="type-caption secondary">marquee.</p>
      <h1 className="type-h1">No page here.</h1>
      <Link href="/" className={buttonClass("primary", "md")}>
        Back to the overview
      </Link>
    </main>
  );
}
