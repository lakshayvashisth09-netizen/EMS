import React from "react";

const Header = ({ data, onLogout }) => {
  const name = data?.name || "User";

  const handleClick = () => {
    console.log("logout clicked");
    if (typeof onLogout === "function") onLogout();
    else console.error("onLogout prop missing in Header");
  };

  return (
    <div className="flex items-end justify-between px-10 py-5 border-b-2 border-gray-300">
      <h1 className="text-2xl font-medium">
        hello <br /> <span className="text-3xl font-semibold">{name}👋</span>
      </h1>

      <button
        type="button"
        onClick={handleClick}
        className="bg-teal-600 text-white px-5 py-2 rounded-sm text-lg font-medium"
      >
        Log out
      </button>
    </div>
  );
};

export default Header;
