import React from "react";

function TaskCard({ title, project, priority, xp, description, onClick }) {
  return (
    <div
      className="flex flex-col bg-gray-500 hover:bg-slate-600 text-white px-2 py-1 rounded-md cursor-pointer transition-all text-xs"
      title={`${title}\n\nDescription: ${description || "No description"}\nXP: ${xp || "—"}`}
      onClick={onClick}
    >
      {/* Title */}
      <div className="truncate font-semibold">{title}</div>

      {/* Project and Priority Info */}
      <div className="flex flex-col justify-between text-slate-300 text-[10px] mt-1">
        <span className="truncate">Project: {project}</span>
        <span className="truncate">Priority: {priority}</span>
        {xp && <span className="truncate">XP: {xp}</span>}
      </div>
    </div>
  );
}

export default TaskCard;
