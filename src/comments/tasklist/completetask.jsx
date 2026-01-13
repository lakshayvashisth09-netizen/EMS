import React from "react";

const Completetask = ({ task }) => {
  return (
    <div className="min-w-[360px] max-w-[360px] h-[360px] rounded-2xl p-6 bg-blue-400 text-black shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-blue-600/40">
            {task.category || "Task"}
          </span>
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/25">
            Completed
          </span>
        </div>
        <span className="text-sm font-semibold">{task.date || ""}</span>
      </div>

      <div className="mt-4">
        <h2 className="text-2xl font-bold leading-tight">{task.title}</h2>
        <p className="text-sm mt-2 opacity-90">{task.description}</p>
      </div>

      <div className="mt-4 text-sm">
        <div className="flex justify-between opacity-90">
          <span>Task No</span>
          <span className="font-semibold">#{task.taskNo}</span>
        </div>
        <div className="flex justify-between opacity-90 mt-1">
          <span>Priority</span>
          <span className="font-semibold">{task.priority || "—"}</span>
        </div>
        <div className="flex justify-between opacity-90 mt-1">
          <span>Accepted</span>
          <span className="font-semibold">{task.accepted ? "Yes" : "No"}</span>
        </div>
      </div>

      <div className="mt-5">
        <button
          disabled
          className="w-full py-2 rounded-lg bg-blue-700/40 text-white font-semibold cursor-not-allowed"
        >
          Completed ✅
        </button>
      </div>
    </div>
  );
};

export default Completetask;
