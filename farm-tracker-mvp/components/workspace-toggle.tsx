"use client";

import { Workspace } from "@/types";

type Props = {
  workspace: Workspace;
  setWorkspace: (value: Workspace) => void;
};

export function WorkspaceToggle({ workspace, setWorkspace }: Props) {
  return (
    <div className="segmented" aria-label="Workspace toggle">
      <button
        className={workspace === "farmer" ? "on" : ""}
        onClick={() => setWorkspace("farmer")}
        type="button"
      >
        Farmer workspace
      </button>
      <button
        className={workspace === "research" ? "on" : ""}
        onClick={() => setWorkspace("research")}
        type="button"
      >
        Research workspace
      </button>
    </div>
  );
}
