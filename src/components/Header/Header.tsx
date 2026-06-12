import {
  Button,
  Avatar,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

interface HeaderProps {
  onAddUser: () => void;
}

export default function Header({
  onAddUser,
}: HeaderProps) {
  return (
    <div
  className="
    mb-6
    rounded-3xl
    p-5 md:p-6
    flex
    flex-col
    md:flex-row
    gap-5
    md:gap-0
    justify-between
    md:items-center
    shadow-lg
  "
  style={{
    background:
      "linear-gradient(135deg,#6366F1,#8B5CF6)",
  }}
>
  {/* Left Content */}
  <div>
    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
      Welcome Back, Arvind 👋
    </h1>

    <p className="text-indigo-100 mt-2 text-sm md:text-base lg:text-lg">
      Manage your users and dashboard
    </p>
  </div>

  {/* Right Section */}
  <div className="flex flex-wrap items-center gap-3">
    <IconButton
      sx={{
        bgcolor: "rgba(255,255,255,0.15)",
        color: "#fff",
        "&:hover": {
          bgcolor: "rgba(255,255,255,0.25)",
        },
      }}
    >
      <NotificationsNoneIcon />
    </IconButton>

    <Avatar
      sx={{
        width: 42,
        height: 42,
        bgcolor: "#fff",
        color: "#6366F1",
        fontWeight: "bold",
      }}
    >
      A
    </Avatar>

    <Button
      variant="contained"
      onClick={onAddUser}
      startIcon={<AddIcon />}
      sx={{
        bgcolor: "#fff",
        color: "#6366F1",
        borderRadius: "14px",
        textTransform: "none",
        fontWeight: 600,
        px: 3,
        py: 1,
        boxShadow:
          "0 8px 20px rgba(0,0,0,0.15)",
        "&:hover": {
          bgcolor: "#f8fafc",
        },
      }}
    >
      Add User
    </Button>
  </div>
</div>
  );
}