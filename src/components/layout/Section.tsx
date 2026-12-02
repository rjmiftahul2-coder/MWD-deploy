import { cn } from "@/lib/utils";

export function Section({
  children,
  id,
  className,
  as: Tag = "section",
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  as?: "section" | "div" | "article";
}) {
  return (
    <Tag id={id} className={cn("section-y", className)}>
      {children}
    </Tag>
  );
}
