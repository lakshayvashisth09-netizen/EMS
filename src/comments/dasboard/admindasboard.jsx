import React, { useEffect, useMemo, useState } from "react";
import Header from "../other/Header";
import Createtask from "../other/createtask";
import { getlocalstorage, setlocalstorage } from "../../utils/localstorage";

const Admindasboard = ({ onLogout }) => {
  const [refresh, setRefresh] = useState(0);

  // ✅ Correct: side-effect in useEffect
  useEffect(() => {
    const hasEmp = localStorage.getItem("Employees");
    const hasAdmin = localStorage.getItem("Admin");
    if (!hasEmp || !hasAdmin) setlocalstorage();
  }, []);

  const { Employees = [] } = getlocalstorage() || {};

  // Flatten all tasks (for table)
  const allTasks = useMemo(() => {
    const list = [];

    Employees.forEach((emp) => {
      (emp.tasks || []).forEach((task) => {
        const status = task.completed
          ? "Completed"
          : task.failed
          ? "Failed"
          : task.active
          ? "Active"
          : task.newTask
          ? "New"
          : "Pending";

        const badge =
          status === "Completed"
            ? "bg-blue-100 text-blue-700"
            : status === "Failed"
            ? "bg-orange-100 text-orange-700"
            : status === "Active"
            ? "bg-green-100 text-green-700"
            : status === "New"
            ? "bg-red-100 text-red-700"
            : "bg-slate-100 text-slate-700";

        list.push({
          employeeName: emp.name,
          employeeEmail: emp.email,
          title: task.title,
          category: task.category,
          date: task.date,
          status,
          badge,
          taskNo: task.taskNo,
        });
      });
    });

    return list;
  }, [Employees, refresh]);

  const triggerRefresh = () => setRefresh((p) => p + 1);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-100 via-slate-200 to-teal-100 text-slate-900 p-8">
      {/* ✅ Logout works because Header calls onLogout */}
      <Header data={{ name: "Admin" }} onLogout={onLogout} />

      <div className="mt-8 grid grid-cols-12 gap-6">
        {/* left: create form */}
        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-2xl bg-white/70 backdrop-blur border border-white/60 shadow-xl shadow-slate-300/40 p-6">
            <h2 className="text-lg font-extrabold text-slate-800 mb-4">
              Create Task
            </h2>
            <Createtask onCreated={triggerRefresh} />
          </div>
        </div>

        {/* right: employees list */}
        <div className="col-span-12 lg:col-span-5">
          <div className="rounded-2xl bg-white/70 backdrop-blur border border-white/60 shadow-xl shadow-slate-300/40 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-slate-800">Employees</h2>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                Total: {Employees.length}
              </span>
            </div>

            <div className="space-y-3 max-h-[360px] overflow-auto pr-2">
              {Employees.map((e) => (
                <div
                  key={e.id}
                  className="group rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-extrabold text-slate-900 leading-none">
                        {e.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{e.email}</div>
                      <div className="text-xs text-slate-700 mt-2">
                        Tasks: <span className="font-bold">{(e.tasks || []).length}</span>
                      </div>
                    </div>

                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-400 opacity-90 flex items-center justify-center text-white font-black">
                      {String(e.name || "?").slice(0, 1).toUpperCase()}
                    </div>
                  </div>

                  <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-teal-500 to-emerald-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* bottom: tasks table */}
        <div className="col-span-12">
          <div className="rounded-2xl bg-white/70 backdrop-blur border border-white/60 shadow-xl shadow-slate-300/40 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-extrabold text-slate-800">All Tasks</h2>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                Total: {allTasks.length}
              </span>
            </div>

            <div className="grid grid-cols-12 px-6 py-3 text-xs font-extrabold text-slate-700 bg-gradient-to-r from-white to-slate-100 border-b border-slate-200">
              <div className="col-span-3">Employee</div>
              <div className="col-span-3">Title</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2 text-right">Status</div>
            </div>

            <div className="max-h-[340px] overflow-auto">
              {allTasks.map((t, i) => (
                <div
                  key={`${t.employeeEmail}-${t.taskNo}-${i}`}
                  className={`relative grid grid-cols-12 px-6 py-4 border-b border-slate-200 items-center transition
                  hover:bg-white ${i % 2 === 0 ? "bg-white/80" : "bg-slate-50/80"}`}
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-1.5 rounded-r
                      ${
                        t.status === "Completed"
                          ? "bg-blue-500"
                          : t.status === "Failed"
                          ? "bg-orange-500"
                          : t.status === "Active"
                          ? "bg-green-500"
                          : t.status === "New"
                          ? "bg-red-500"
                          : "bg-slate-400"
                      }`}
                  />

                  <div className="col-span-3 pl-3">
                    <div className="font-extrabold text-slate-900">{t.employeeName}</div>
                    <div className="text-xs text-slate-500">{t.employeeEmail}</div>
                  </div>

                  <div className="col-span-3 font-semibold text-slate-900">{t.title}</div>

                  <div className="col-span-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {t.category}
                    </span>
                  </div>

                  <div className="col-span-2 text-sm text-slate-700">{t.date}</div>

                  <div className="col-span-2 flex justify-end">
                    <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${t.badge}`}>
                      {t.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {allTasks.length === 0 && (
              <div className="p-8 text-sm text-slate-500">No tasks found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admindasboard;
