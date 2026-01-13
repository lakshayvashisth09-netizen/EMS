import React from "react";
import { getlocalstorage } from "../../utils/localstorage";

const Newtask = ({ task, employeeEmail }) => {
  const updateTask = (updater) => {
    const { Employees = [], Admin = [] } = getlocalstorage() || {};

    const updatedEmployees = Employees.map((emp) => {
      if (emp.email !== employeeEmail) return emp;

      const updatedTasks = (emp.tasks || []).map((t) => {
        if (t.taskNo !== task.taskNo) return t;
        return updater(t);
      });

      return { ...emp, tasks: updatedTasks };
    });

    localStorage.setItem("Employees", JSON.stringify(updatedEmployees));
    localStorage.setItem("Admin", JSON.stringify(Admin));
    window.location.reload();
  };

  const accept = () => {
    updateTask((t) => ({
      ...t,
      accepted: true,
      newTask: false,
      active: true,
      completed: false,
      failed: false,
    }));
  };

  const reject = () => {
    updateTask((t) => ({
      ...t,
      accepted: false,
      newTask: false,
      active: false,
      completed: false,
      failed: true, // reject => failed
    }));
  };

  return (
    <div className="min-w-[360px] max-w-[360px] h-[360px] rounded-2xl p-6 bg-red-400 text-black shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-red-500/40">
            {task.category || "Task"}
          </span>
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-white/25">
            New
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
          <span className="font-semibold">No</span>
        </div>
      </div>

      <div className="flex gap-3 mt-5">
        <button
          onClick={accept}
          className="flex-1 py-2 rounded-lg bg-green-600 text-white font-semibold"
        >
          Accept
        </button>
        <button
          onClick={reject}
          className="flex-1 py-2 rounded-lg bg-slate-700 text-white font-semibold"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default Newtask;
