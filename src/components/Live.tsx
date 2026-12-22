import { liveText } from "@/lib/courses";

/** A fee or a start date that depends on today. The server prints it; SiteEffects prints it again in the
    browser, so it stays right after a deadline without a new build. See liveText() for the kinds. */
export default function Live({ of, className }: { of: string; className?: string }) {
  const text = liveText(of);
  return <span data-live={of} className={className} hidden={text ? undefined : true} suppressHydrationWarning>{text}</span>;
}
