import React, { useState } from "react";
import { getlocalstorage } from "../../utils/localstorage";

const Createtask = ({ onCreated }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [assignTo, setAssignTo] = useState(""); // email OR name
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();

    if (!title.trim() || !date || !assignTo.trim() || !category.trim() || !description.trim()) {
      alert("All fields are required");
      return;
    }

    const { Employees = [], Admin = [] } = getlocalstorage() || {};

    const empIndex = Employees.findIndex(
      (emp) =>
        emp.email?.toLowerCase() === assignTo.trim().toLowerCase() ||
        emp.name?.toLowerCase() === assignTo.trim().toLowerCase()
    );

    if (empIndex === -1) {
      alert("Employee not found. Use employee email (best) or exact name.");
      return;
    }

    const employee = Employees[empIndex];
    const tasks = employee.tasks || [];

    const nextTaskNo =
      tasks.length > 0 ? Math.max(...tasks.map((t) => Number(t.taskNo || 0))) + 1 : 1;

    const newTask = {
      taskNo: nextTaskNo,
      title: title.trim(),
      description: description.trim(),
      date,
      category: category.trim(),
      priority,
      accepted: false,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    };

    const updatedEmployees = [...Employees];
    updatedEmployees[empIndex] = { ...employee, tasks: [newTask, ...tasks] };

    localStorage.setItem("Employees", JSON.stringify(updatedEmployees));
    localStorage.setItem("Admin", JSON.stringify(Admin));

    setTitle("");
    setDate("");
    setAssignTo("");
    setCategory("");
    setPriority("Medium");
    setDescription("");

    onCreated?.();
    alert("Task created ✅");
  };

  const inputBase =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm outline-none " +
    "focus:border-teal-500 focus:ring-2 focus:ring-teal-200 placeholder:text-slate-400";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-teal-50 shadow-xl shadow-slate-300/40">
      {/* header band */}
      <div className="relative px-6 pt-6 pb-5">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500 opacity-15" />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 leading-tight">
              Create a New Task
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Assign tasks fast. Use employee <span className="font-semibold">email</span> for zero mistakes.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-slate-700 border border-slate-200">
            ⚡ Quick Create
          </span>
        </div>
      </div>

      <form onSubmit={handleCreate} className="px-6 pb-6">
        <div className="rounded-2xl border border-slate-200 bg-white/60 p-5 backdrop-blur">
          <div className="grid grid-cols-12 gap-5">
            {/* Title */}
            <div className="col-span-12 md:col-span-6">
              <label className="text-xs font-extrabold tracking-wide text-slate-700">
                TASK TITLE
              </label>
              <input
                className={inputBase}
                placeholder="e.g. Fix login bug"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Date */}
            <div className="col-span-12 md:col-span-6">
              <label className="text-xs font-extrabold tracking-wide text-slate-700">
                DEADLINE
              </label>
              <input
                type="date"
                className={inputBase}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            {/* Assign */}
            <div className="col-span-12 md:col-span-6">
              <label className="text-xs font-extrabold tracking-wide text-slate-700">
                ASSIGN TO
              </label>
              <input
                className={inputBase}
                placeholder="emp2@company.com (recommended)"
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
              />
              <div className="mt-2 text-[11px] text-slate-500">
                ✅ Email best • Name pe typo hua toh task nahi lagega
              </div>
            </div>

            {/* Category */}
            <div className="col-span-12 md:col-span-6">
              <label className="text-xs font-extrabold tracking-wide text-slate-700">
                CATEGORY
              </label>
              <input
                className={inputBase}
                placeholder="Design / Bug Fix / Testing..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>

            {/* Priority */}
            <div className="col-span-12 md:col-span-6">
              <label className="text-xs font-extrabold tracking-wide text-slate-700">
                PRIORITY
              </label>
              <select
                className={inputBase + " cursor-pointer"}
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              {/* priority pills */}
              <div className="mt-3 flex gap-2 flex-wrap">
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-red-100 text-red-700">
                  High
                </span>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-700">
                  Medium
                </span>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                  Low
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="col-span-12">
              <label className="text-xs font-extrabold tracking-wide text-slate-700">
                DESCRIPTION
              </label>
              <textarea
                rows={6}
                className={
                  "mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm outline-none " +
                  "focus:border-teal-500 focus:ring-2 focus:ring-teal-200 placeholder:text-slate-400"
                }
                placeholder="Write task description clearly..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          {/* CTA */}
          <button
            type="submit"
            className="mt-6 w-full rounded-xl py-3.5 text-sm font-extrabold text-white shadow-xl shadow-teal-300/40
            bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500 hover:brightness-105 active:scale-[0.99] transition"
          >
            Create Task 🚀
          </button>

          <div className="mt-3 text-[11px] text-slate-500 text-center">
            New tasks go as <span className="font-bold">New</span> (not accepted). Employee can accept later.
          </div>
        </div>
      </form>
    </div>
  );
};

export default Createtask;
