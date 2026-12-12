type Item = { label: string; href?: string; children?: { label: string; href: string }[] };

export function NavList({ items, variant }: { items: Item[]; variant: "bar" | "stack" }) {
  const bar = variant === "bar";

  return (
    <ul className={bar ? "flex items-center gap-7 text-sm font-semibold" : "space-y-4 font-semibold"}>
      {items.map((item) => (
        <li key={item.label} className="group/item relative">
          {item.href ? (
            <a href={item.href} className="block py-1 hover:text-red">
              {item.label}
            </a>
          ) : bar ? (
            <button type="button" className="flex cursor-default items-center gap-1.5 py-1 hover:text-red">
              {item.label}
              <span aria-hidden className="mb-1 size-1.5 rotate-45 border-b-2 border-r-2 border-current" />
            </button>
          ) : (
            <span className="text-navy/60">{item.label}</span>
          )}
          {item.children && (
            <ul
              className={
                bar
                  ? "invisible absolute left-0 top-full min-w-64 border-t-2 border-red bg-white py-2 opacity-0 shadow-xl transition-opacity group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100"
                  : "mt-2 space-y-2 border-l-2 border-red pl-4 font-medium"
              }
            >
              {item.children.map((child) => (
                <li key={child.href}>
                  <a href={child.href} className={bar ? "block px-4 py-2 hover:bg-surface hover:text-red" : "block py-1"}>
                    {child.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
