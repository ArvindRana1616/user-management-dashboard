import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import BarChartIcon from "@mui/icons-material/BarChart";

export default function Sidebar() {
  return (
    <div
  className="
    w-full
    lg:w-64
    bg-slate-900
    text-white
    p-4 md:p-6
    rounded-3xl
    shadow-2xl
    lg:min-h-screen
  "
>
  {/* Logo / Title */}
  <div className="mb-4 lg:mb-10">
    <h2 className="text-2xl md:text-3xl font-bold">
      Admin Panel
    </h2>

    <p className="hidden lg:block text-slate-400 text-sm mt-1">
      User Management System
    </p>
  </div>

  {/* Menu */}
  <ul
    className="
      flex
      lg:flex-col
      gap-3
      overflow-x-auto
      lg:overflow-visible
      pb-2
      lg:pb-0
    "
  >
    {/* Dashboard */}
    <li
      className="
        flex items-center gap-3
        bg-gradient-to-r
        from-indigo-500
        to-purple-500
        p-3
        rounded-xl
        cursor-pointer
        shadow-lg
        whitespace-nowrap
        min-w-fit
      "
    >
      <DashboardIcon />
      <span className="font-medium">
        Dashboard
      </span>
    </li>

    {/* Users */}
    <li
      className="
        flex items-center gap-3
        p-3
        rounded-xl
        cursor-pointer
        transition-all
        duration-300
        hover:bg-slate-800
        whitespace-nowrap
        min-w-fit
      "
    >
      <PeopleIcon />
      <span>Users</span>
    </li>

    {/* Reports */}
    <li
      className="
        flex items-center gap-3
        p-3
        rounded-xl
        cursor-pointer
        transition-all
        duration-300
        hover:bg-slate-800
        whitespace-nowrap
        min-w-fit
      "
    >
      <BarChartIcon />
      <span>Reports</span>
    </li>

    {/* Settings */}
    <li
      className="
        flex items-center gap-3
        p-3
        rounded-xl
        cursor-pointer
        transition-all
        duration-300
        hover:bg-slate-800
        whitespace-nowrap
        min-w-fit
      "
    >
      <SettingsIcon />
      <span>Settings</span>
    </li>
  </ul>

  {/* Bottom Section */}
  <div className="hidden lg:block mt-12 p-4 rounded-2xl bg-slate-800">
    <p className="text-sm text-slate-300">
      Total Users
    </p>

    <h3 className="text-2xl font-bold mt-1">
      12
    </h3>
  </div>
</div>
  );
}