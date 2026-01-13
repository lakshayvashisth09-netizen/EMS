import React from "react";
import Newtask from "../tasklist/newtask";
import AcceptTask from "../tasklist/acceptTask";
import Completetask from "../tasklist/completetask";
import Failtask from "../tasklist/failtask";

const TaskList = ({ tasks = [], employeeEmail }) => {
  const newTasks = tasks.filter(
    (t) => t.newTask && !t.accepted && !t.completed && !t.failed
  );
  const acceptedTasks = tasks.filter(
    (t) => t.accepted && !t.completed && !t.failed
  );
  const completedTasks = tasks.filter((t) => t.completed);
  const failedTasks = tasks.filter((t) => t.failed);

  return (
    <div className="mt-8">
      <div className="flex gap-6 overflow-x-auto pb-4 pr-2 pl-6 no-scrollbar">
        {newTasks.map((t) => (
          <Newtask key={t.taskNo} task={t} employeeEmail={employeeEmail} />
        ))}

        {acceptedTasks.map((t) => (
          <AcceptTask key={t.taskNo} task={t} employeeEmail={employeeEmail} />
        ))}

        {completedTasks.map((t) => (
          <Completetask key={t.taskNo} task={t} employeeEmail={employeeEmail} />
        ))}

        {failedTasks.map((t) => (
          <Failtask key={t.taskNo} task={t} employeeEmail={employeeEmail} />
        ))}

        {tasks.length === 0 && (
          <div className="min-w-[360px] rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-900">No tasks</h3>
            <p className="text-sm text-slate-500 mt-1">
              Admin hasn’t assigned anything yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
