import React from "react";
import Header from "../other/Header";
import Tasklistnumber from "../other/Tasklistnumber";
import TaskList from "../tasklist/TaskList";
import { getlocalstorage } from "../../utils/localstorage";

const Employedasboard = ({ onLogout }) => {
  const { Employees = [] } = getlocalstorage() || {};
  const logged = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const employee = Employees.find((e) => e.email === logged?.email) || null;
  const tasks = employee?.tasks || [];

  // ✅ quick debug (console me check kar)
  console.log("LOGGED:", logged);
  console.log("EMPLOYEE:", employee);
  console.log("TASKS:", tasks);

  return (
    <div className="min-h-screen w-full bg-gray-100 text-black p-10">
      <Header data={employee} onLogout={onLogout} />

      {/* ✅ yahi tasks pass kar raha hai, isi se count banega */}
      <Tasklistnumber tasks={tasks} />

      {/* ✅ employeeEmail bhi bhej (buttons update ke liye kaam aayega) */}
      <TaskList tasks={tasks} employeeEmail={employee?.email} />
    </div>
  );
};

export default Employedasboard;
