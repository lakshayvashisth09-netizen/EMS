import React from "react";

const Tasklistnumber = ({ tasks = [] }) => {
  const newCount = tasks.filter((t) => t.newTask && !t.accepted && !t.completed && !t.failed).length;
  const activeCount = tasks.filter((t) => t.accepted && t.active && !t.completed && !t.failed).length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const failedCount = tasks.filter((t) => t.failed).length;

  return (
    <div className="flex justify-between gap-5 mt-5 flex-wrap">
      <div className="py-6 px-9 rounded-xl w-[45%] bg-red-400">
        <h2 className="text-2xl font-semibold">{newCount}</h2>
        <h3 className="text-xl font-medium">New task</h3>
      </div>

      <div className="py-6 px-9 rounded-xl w-[45%] bg-green-400">
        <h2 className="text-2xl font-semibold">{activeCount}</h2>
        <h3 className="text-xl font-medium">Active task</h3>
      </div>

      <div className="py-6 px-9 rounded-xl w-[45%] bg-blue-400">
        <h2 className="text-2xl font-semibold">{completedCount}</h2>
        <h3 className="text-xl font-medium">Completed</h3>
      </div>

      <div className="py-6 px-9 rounded-xl w-[45%] bg-orange-400">
        <h2 className="text-2xl font-semibold">{failedCount}</h2>
        <h3 className="text-xl font-medium">Failed</h3>
      </div>
    </div>
  );
};

export default Tasklistnumber;
