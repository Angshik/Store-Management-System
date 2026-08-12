import { useState } from "react";

export default function MenuTree({ nodes, checkedIds, onToggle, depth = 0 }) {
  return (
    <ul className={depth === 0 ? "" : "ml-6"}>
      {nodes.map((node) => (
        <MenuTreeNode
          key={node.id}
          node={node}
          checkedIds={checkedIds}
          onToggle={onToggle}
          depth={depth}
        />
      ))}
    </ul>
  );
}

// Recursively figures out a parent's tri-state: 'checked', 'indeterminate', or 'unchecked'.
function getNodeState(node, checkedIds) {
  const hasChildren = node.children && node.children.length > 0;

  if (!hasChildren) {
    return checkedIds.has(node.id) ? "checked" : "unchecked";
  }

  const childStates = node.children.map((child) => getNodeState(child, checkedIds));
  const allChecked = childStates.every((s) => s === "checked");
  const anyChecked = childStates.some((s) => s === "checked" || s === "indeterminate");

  if (allChecked) return "checked";
  if (anyChecked) return "indeterminate";
  return "unchecked";
}

function MenuTreeNode({ node, checkedIds, onToggle, depth }) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = node.children && node.children.length > 0;
  const state = getNodeState(node, checkedIds);

  return (
    <li className="py-0.5">
      <div className="flex items-center gap-2">
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="text-white/80 text-xs w-4 shrink-0"
          >
            [{expanded ? "-" : "+"}]
          </button>
        ) : (
          <span className="w-4 shrink-0" />
        )}

        {hasChildren ? (
          // Parent: derived indicator only, not directly clickable.
          <span
            className={[
              "w-4 h-4 rounded-sm shrink-0 flex items-center justify-center text-[10px]",
              state === "checked" && "bg-emerald-400",
              state === "indeterminate" && "bg-gray-400/60",
              state === "unchecked" && "bg-white/10 border border-white/30",
            ].join(" ")}
          >
            {state === "checked" && "✓"}
            {state === "indeterminate" && "–"}
          </span>
        ) : (
          // Leaf: real checkbox, the only thing that actually saves.
          <input
            type="checkbox"
            checked={state === "checked"}
            onChange={() => onToggle(node.id)}
            className="accent-emerald-400 w-4 h-4"
          />
        )}

        <span className="text-white text-sm font-semibold">{node.name}</span>
      </div>

      {hasChildren && expanded && (
        <MenuTree
          nodes={node.children}
          checkedIds={checkedIds}
          onToggle={onToggle}
          depth={depth + 1}
        />
      )}
    </li>
  );
}