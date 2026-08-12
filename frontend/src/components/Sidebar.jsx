import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Logo from "./Logo";
import SidebarNode from "./SidebarNode";
import { navConfig } from "../data/navConfig";

function findOpenAncestors(nodes, pathname, trail = []) {
  for (const node of nodes) {
    if (node.path && node.path === pathname) {
      return trail;
    }
    if (node.children) {
      const found = findOpenAncestors(node.children, pathname, [
        ...trail,
        node.id,
      ]);
      if (found) return found;
    }
  }
  return null;
}

const topLevelIds = navConfig.map((n) => n.id);

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const [openIds, setOpenIds] = useState(() => new Set());

  useEffect(() => {
    const ancestors = findOpenAncestors(navConfig, location.pathname);
    if (ancestors) {
      setOpenIds((prev) => {
        const next = new Set(prev);
        ancestors.forEach((id) => next.add(id));
        return next;
      });
    }
  }, [location.pathname]);

  const toggle = (id, siblingIds) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      const wasOpen = next.has(id);
      siblingIds.forEach((siblingId) => next.delete(siblingId));
      if (!wasOpen) next.add(id);
      return next;
    });
  };

  return (
    <>
      {/* mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={[
          "fixed lg:static inset-y-0 left-0 z-40 w-[330px] max-w-[85vw]",
          "flex flex-col bg-[#0f2f33] overflow-y-auto",
          "transition-transform duration-200 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <Logo />
        <nav className="flex-1">
          {navConfig.map((node) => (
            <SidebarNode
              key={node.id}
              node={node}
              depth={0}
              openIds={openIds}
              onToggle={toggle}
              siblingIds={topLevelIds}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}
