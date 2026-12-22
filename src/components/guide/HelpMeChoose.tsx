/** Opens the course guide. A real link, so it still leads somewhere without JavaScript and from the Enroll page. */
export default function HelpMeChoose({ className, children = "Help me choose" }: { className?: string; children?: React.ReactNode }) {
  return <a href="/#help-me-choose" data-guide-open="" className={className}>{children}</a>;
}
