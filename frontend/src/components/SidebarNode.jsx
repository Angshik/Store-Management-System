import { NavLink, useLocation } from "react-router-dom";

export default function SidebarNode({ node, depth, openIds, onToggle, siblingIds }) {
  const location = useLocation();
  const hasChildren = Array.isArray(node.children);
  const isOpen = openIds.has(node.id);

  if (!hasChildren) {
    // Leaf route item
    const isActive = location.pathname === node.path;
    return (
      <NavLink
        to={node.path}
        className={[
          "flex items-center gap-2 py-2 text-sm text-white/90 transition-colors",
          depth === 2 ? "pl-11 pr-3" : "pl-6 pr-3",
          isActive
            ? "bg-[#1f7a8c] font-semibold text-white"
            : "hover:bg-black/10",
        ].join(" ")}
      >
        {isActive && (
          <span className="h-2 w-2 rounded-full bg-[#4caf50] shrink-0" />
        )}
        <span className={isActive ? "" : "pl-4"}>{node.label}</span>
      </NavLink>
    );
  }

  // Group node (depth 0 top section, or depth 1 category)
  const isEmpty = node.children.length === 0;
  const childSiblingIds = node.children.map((c) => c.id);

  const rowBase = "w-full flex items-center justify-between pr-3 transition-colors";
  const rowPadding = depth === 0 ? "px-4 py-3" : "pl-6 pr-3 py-2";

  const rowBg =
    depth === 0
      ? isOpen
        ? "bg-[#123c40] font-bold"
        : "bg-[#0f2f33] hover:bg-[#153a3f]"
      : isOpen
      ? "bg-[#7a9463]/40 font-semibold"
      : "hover:bg-black/10";

  return (
    <div>
      <button
        type="button"
        onClick={() => !isEmpty && onToggle(node.id, siblingIds)}
        disabled={isEmpty}
        className={[rowBase, rowPadding, rowBg, "text-white", isEmpty ? "opacity-60 cursor-default" : ""].join(
          " "
        )}
      >
        <span className="flex items-center gap-2 text-sm">
          {depth === 1 && isOpen && <span aria-hidden>👉</span>}
          {node.label}
        </span>

        {depth === 0 ? (
          <span className="text-xs">{isOpen ? "▾" : "▸"}</span>
        ) : (
          !isEmpty && <span className="text-xs">{isOpen ? "−" : "+"}</span>
        )}
      </button>

      {isOpen && (
        <div className={depth === 0 ? "bg-[#7a9463]" : ""}>
          {isEmpty ? (
            <p className="pl-11 pr-3 py-2 text-xs italic text-white/70">
              More items coming soon
            </p>
          ) : (
            node.children.map((child) => (
              <SidebarNode
                key={child.id}
                node={child}
                depth={depth + 1}
                openIds={openIds}
                onToggle={onToggle}
                siblingIds={childSiblingIds}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
