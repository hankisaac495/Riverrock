/** Centered page column with the standard gutters. */
export function Container({
  children,
  className = "",
  as: Tag = "div",
  ...rest
}: { children: React.ReactNode; className?: string; as?: "div" | "section" | "header" | "article" } & Omit<
  React.HTMLAttributes<HTMLElement>,
  "className" | "children"
>) {
  return (
    <Tag className={`mx-auto w-full max-w-content px-gutter ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
