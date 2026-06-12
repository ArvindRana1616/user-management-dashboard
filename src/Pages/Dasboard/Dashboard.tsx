import Header from "../../components/Header/Header";
import SideBar from "../../components/Sidebar/Sidebar";
import UserCard from "../../components/UserCard/UseCard";
import { useState } from "react";
import { users } from "../../types/Users";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { User } from "../../types/User";

function Dashboard() {
   const [usersList, setUsersList] = useState(users);
   const [open, setOpen] = useState(false);
   const [editingUser, setEditingUser] =useState(null);
   const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });
  const handleAddUser = () => {
  const newUser = {
    id: Date.now(),
    name: formData.name,
    email: formData.email,
    role: formData.role,
  };

  setUsersList([
    ...usersList,
    newUser,
  ]);

  setFormData({
    name: "",
    email: "",
    role: "",
  });

  setOpen(false);

};

const handleSaveUser = () => {
  if (editingUser) {
    // Edit Mode

    setUsersList(
      usersList.map((user) =>
        user.id === editingUser.id
          ? {
              ...user,
              name: formData.name,
              email: formData.email,
              role: formData.role,
            }
          : user
      )
    );
  } else {
    // Add Mode

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
    };

    setUsersList([
      ...usersList,
      newUser,
    ]);
  }

  setFormData({
    name: "",
    email: "",
    role: "",
  });

  setEditingUser(null);

  setOpen(false);
};
 const handleEditClick = (user: User) => {
  setEditingUser(user);

  setFormData({
    name: user.name,
    email: user.email,
    role: user.role,
  });

  setOpen(true);
};  

const handleDeleteUser = (id: number) => {
  setUsersList(
    usersList.filter(
      (user) => user.id !== id
    )
  );
};
return (
   <>
  <div className="p-4 md:p-6 lg:p-8 bg-slate-100 min-h-screen">
    
    <Header onAddUser={() => setOpen(true)} />

    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
      <div className="bg-white rounded-3xl p-5 shadow-md">
        <p className="text-gray-500 text-sm">
          Total Users
        </p>

        <h2 className="text-3xl font-bold text-indigo-600 mt-2">
          {usersList.length}
        </h2>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-md">
        <p className="text-gray-500 text-sm">
          Developers
        </p>

        <h2 className="text-3xl font-bold text-green-600 mt-2">
          {
            usersList.filter(
              (u) =>
                u.role === "Frontend Developer" ||
                u.role === "React Developer"
            ).length
          }
        </h2>
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-md">
        <p className="text-gray-500 text-sm">
          UI Developers
        </p>

        <h2 className="text-3xl font-bold text-pink-600 mt-2">
          {
            usersList.filter(
              (u) => u.role === "UI Developer"
            ).length
          }
        </h2>
      </div>
    </div>

    {/* Sidebar + Content */}
    <div className="flex flex-col lg:flex-row gap-6">

      {/* Sidebar */}
      <SideBar />

      {/* Cards */}
      <div className="flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {usersList.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={handleEditClick}
              onDelete={handleDeleteUser}
            />
          ))}
        </div>
      </div>

    </div>
  </div>

  {/* Dialog */}
  <Dialog
    open={open}
    onClose={() => setOpen(false)}
    maxWidth="sm"
    fullWidth
    slotProps={{
      paper: {
        sx: {
          borderRadius: "28px",
          overflow: "hidden",
        },
      },
    }}
  >
    <div
      style={{
        height: "8px",
        background:
          "linear-gradient(90deg,#6366F1,#8B5CF6)",
      }}
    />

    <DialogTitle
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        py: 3,
        px: 4,
        bgcolor: "#fafafa",
        borderBottom: "1px solid #f1f5f9",
      }}
    >
      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: 700,
          }}
        >
          {editingUser
            ? "Edit User"
            : "Add New User"}
        </h2>

        <p
          style={{
            margin: 0,
            color: "#6B7280",
            fontSize: "14px",
          }}
        >
          Manage user information
        </p>
      </div>

      <IconButton
        onClick={() => setOpen(false)}
      >
        <CloseIcon />
      </IconButton>
    </DialogTitle>

    <DialogContent sx={{ p: 4 }}>
      <div className="flex flex-col gap-5 mt-2">

        <TextField
          label="Full Name"
          fullWidth
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <TextField
          label="Email Address"
          fullWidth
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />

        <TextField
          label="Role"
          fullWidth
          value={formData.role}
          onChange={(e) =>
            setFormData({
              ...formData,
              role: e.target.value,
            })
          }
        />

        <div className="flex justify-end gap-3">
          <Button
            variant="outlined"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveUser}
            sx={{
              background:
                "linear-gradient(135deg,#6366F1,#8B5CF6)",
            }}
          >
            {editingUser
              ? "Update User"
              : "Save User"}
          </Button>
        </div>

      </div>
    </DialogContent>
  </Dialog>
</>
  );
}

export default Dashboard;