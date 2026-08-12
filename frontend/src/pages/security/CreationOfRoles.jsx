import { useEffect, useRef, useState } from "react";
import Breadcrumb from "../../components/Breadcrumb";
import MenuTree from "../../components/MenuTree";
import { roleApi, menuApi } from "../../api/roleApi";

export default function CreationOfRoles() {
  const [roles, setRoles] = useState([]);
  const [newRoleName, setNewRoleName] = useState("");
  const [selectedRoleId, setSelectedRoleId] = useState("");
  const [tree, setTree] = useState([]);
  const [checkedIds, setCheckedIds] = useState(new Set());
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [menusLoading, setMenusLoading] = useState(false);

  // Caches each role's fetched tree so re-selecting a role already viewed
  // this session is instant instead of re-hitting the slow /menus endpoint.
  const menuCache = useRef(new Map());
  // Tracks a request currently in flight per role, so rapid double-clicks
  // (or React StrictMode's dev double-invoke) never fire two requests for
  // the same role — they share one promise instead.
  const inFlight = useRef(new Map());
  // Guards against an older, slower request overwriting a newer selection
  // if two role switches happen close together.
  const requestSeq = useRef(0);

  // Single entry point for fetching a role's menu tree, with de-dupe: a
  // second call for the same role while one is already in flight reuses
  // that same promise instead of firing another request.
  function fetchMenusOnce(roleId) {
    if (menuCache.current.has(roleId)) {
      return Promise.resolve(menuCache.current.get(roleId));
    }
    if (inFlight.current.has(roleId)) {
      return inFlight.current.get(roleId);
    }
    const promise = roleApi
      .getMenus(roleId)
      .then((data) => {
        menuCache.current.set(roleId, data);
        return data;
      })
      .finally(() => {
        inFlight.current.delete(roleId);
      });
    inFlight.current.set(roleId, promise);
    return promise;
  }

  useEffect(() => {
    loadRoles();
  }, []);

  async function loadRoles() {
    try {
      const data = await roleApi.list();
      setRoles(data);
    } catch (e) {
      setError(e.message);
    }
  }

  async function loadEmptyTree() {
    try {
      const data = await menuApi.getTree();
      setTree(data);
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleAddRole() {
    if (!newRoleName.trim()) return;
    try {
      setError("");
      const newRole = await roleApi.create(newRoleName.trim());
      setNewRoleName("");
      setRoles((prev) => [...prev, newRole]);
    } catch (e) {
      setError(e.message);
    }
  }

  // Re-fetches the role list from the DB every time the dropdown is opened
  // (click or keyboard focus), so it's always current even if a role was
  // added from elsewhere - not just relying on the optimistic update above.
  async function handleDropdownOpen() {
    try {
      const data = await roleApi.list();
      setRoles(data);
    } catch (e) {
      setError(e.message);
    }
  }

async function handleSelectRole(e) {
  const roleId = e.target.value;
  setSelectedRoleId(roleId);
  setCheckedIds(new Set());

  if (!roleId) {
    setTree([]);
    setMenusLoading(false);
    return;
  }

  // Only skip the spinner if this role's tree is already fully cached
  // from a previous selection.
  const isCached = menuCache.current.has(roleId);

  const mySeq = ++requestSeq.current;
  try {
    setError("");
    if (!isCached) setMenusLoading(true);
    const data = await fetchMenusOnce(roleId);
    if (mySeq !== requestSeq.current) return; // a newer selection has since started
    setTree(data);
    setCheckedIds(new Set(collectChecked(data)));
  } catch (e) {
    if (mySeq === requestSeq.current) setError(e.message);
  } finally {
    if (mySeq === requestSeq.current) setMenusLoading(false);
  }
}

  function collectChecked(nodes) {
    let ids = [];
    for (const node of nodes) {
      if (node.checked) ids.push(node.id);
      if (node.children?.length) ids = ids.concat(collectChecked(node.children));
    }
    return ids;
  }

  function toggleMenu(id) {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  async function handleSave() {
    if (!selectedRoleId) {
      setError("Select a role before saving.");
      return;
    }
    try {
      setSaving(true);
      setError("");
      await roleApi.saveMenus(selectedRoleId, Array.from(checkedIds));
      // Keep the cached tree's checked flags in sync with what was just saved.
      const cached = menuCache.current.get(selectedRoleId);
      if (cached) {
        const syncChecked = (nodes) =>
          nodes.map((n) => ({
            ...n,
            checked: checkedIds.has(n.id),
            children: n.children?.length ? syncChecked(n.children) : n.children,
          }));
        menuCache.current.set(selectedRoleId, syncChecked(cached));
      }
      // Collapse back to just the dropdown after a successful save; picking
      // a role again re-opens the (now updated) menu panel.
      setSelectedRoleId("");
      setTree([]);
      setCheckedIds(new Set());
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Breadcrumb
        crumbs={[
          { label: "Dashboard", to: "/dashboard" },
          { label: "Security" },
          { label: "Transaction" },
          { label: "Creation of Roles" },
        ]}
      />

      <div
        className="mx-4 h-11 flex items-center justify-center rounded-t-md"
        style={{ background: "linear-gradient(90deg, #0d4f4f 0%, #1c7373 100%)" }}
      >
        <span className="text-white font-semibold text-sm sm:text-base">
          Creation of Roles
        </span>
      </div>

      <div className="mx-4 border border-t-0 rounded-b-md p-4">
        <p className="text-right text-xs text-red-600 font-medium mb-3">
          (*) Indicates Mandatory Fields.
        </p>

        {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

        <div className="flex flex-wrap items-center gap-3 mb-3">
          <label className="text-sm font-medium w-40">Role Description:*</label>
          <input
            type="text"
            value={newRoleName}
            onChange={(e) => setNewRoleName(e.target.value)}
            className="border rounded px-2 py-1.5 text-sm w-64"
          />
          <button
            type="button"
            onClick={handleAddRole}
            className="bg-[#0d4f4f] hover:bg-[#0a3d3d] text-white text-sm font-medium px-3 py-1.5 rounded"
          >
            + Add
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <label className="text-sm font-medium w-40">Role Description*</label>
          <select
            value={selectedRoleId}
            onChange={handleSelectRole}
            onFocus={handleDropdownOpen}
            className="border rounded px-2 py-1.5 text-sm w-64 bg-emerald-200"
          >
            <option value="">Select...</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        <hr className="mb-4" />

       {selectedRoleId && (
  <>
    <h3 className="text-red-600 font-semibold text-sm mb-2">Menus</h3>

    <div
      className="rounded-md p-3 max-h-[420px] overflow-y-auto"
      style={{ background: "#0f2f33" }}
    >
      {menusLoading ? (
        <div className="flex items-center justify-center gap-2 text-white/70 text-sm py-8">
          <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Loading menus...
        </div>
      ) : (
        <MenuTree nodes={tree} checkedIds={checkedIds} onToggle={toggleMenu} />
      )}
    </div>
  </>
)}

        <div className="flex justify-end mt-4">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="bg-[#0d4f4f] hover:bg-[#0a3d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-1.5 rounded"
          >
            {saving ? "Saving..." : "+ Save"}
          </button>
        </div>
      </div>
    </div>
  );
}