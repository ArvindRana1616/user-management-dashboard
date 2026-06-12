import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Button,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import type { User } from "../../types/User";

interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserCard({
  user,
  onEdit,
  onDelete,
}: UserCardProps) {
  const roleColors: Record<
    string,
    {
      bg: string;
      color: string;
    }
  > = {
    "Frontend Developer": {
      bg: "#DBEAFE",
      color: "#2563EB",
    },

    "React Developer": {
      bg: "#DCFCE7",
      color: "#16A34A",
    },

    "UI Developer": {
      bg: "#FCE7F3",
      color: "#DB2777",
    },
  };

  const currentRole =
    roleColors[user.role] || {
      bg: "#E5E7EB",
      color: "#374151",
    };

  return (
    <Card
      sx={{
        borderRadius: "24px",
        overflow: "hidden",
        background:
          "linear-gradient(180deg,#ffffff,#f8fafc)",
        border: "1px solid #EEF2FF",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow:
            "0 20px 40px rgba(0,0,0,0.12)",
        },
      }}
    >
      {/* Top Gradient Bar */}
      <div
        style={{
          height: "8px",
          background:
            "linear-gradient(90deg,#6366F1,#8B5CF6)",
        }}
      />

      <CardContent>
        {/* Avatar + User Info */}
        <div className="flex items-center gap-4">
          <Avatar
            sx={{
              width: 68,
              height: 68,
              background:
                "linear-gradient(135deg,#6366F1,#8B5CF6)",
              border:
                "4px solid rgba(255,255,255,0.8)",
              boxShadow:
                "0 10px 25px rgba(99,102,241,0.30)",
            }}
          >
            <PersonIcon
              sx={{ fontSize: 34 }}
            />
          </Avatar>

          <div>
            <div className="flex items-center gap-2">
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {user.name}
              </Typography>

              <Chip
                label={`#${user.id}`}
                size="small"
                sx={{
                  bgcolor: "#EEF2FF",
                  color: "#6366F1",
                  fontWeight: 600,
                }}
              />
            </div>

            <Typography
              variant="body2"
              sx={{
                color: "#6B7280",
                mt: 0.5,
              }}
            >
              {user.email}
            </Typography>
          </div>
        </div>

        {/* Role Chip */}
        <div className="mt-5">
          <Chip
            label={user.role}
            sx={{
              background:
                currentRole.bg,
              color:
                currentRole.color,
              fontWeight: 600,
              borderRadius: "999px",
              px: 1,
              fontSize: "12px",
              letterSpacing: "0.3px",
            }}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => onEdit(user)}
            sx={{
              textTransform:
                "none",
              borderRadius: "14px",
              fontWeight: 600,
              px: 2,
              background:
                "linear-gradient(135deg,#6366F1,#8B5CF6)",
              boxShadow:
                "0 8px 20px rgba(99,102,241,0.25)",
            }}
          >
            Edit
          </Button>

          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() =>
              onDelete(user.id)
            }
            sx={{
              textTransform:
                "none",
              borderRadius: "14px",
              fontWeight: 600,
              px: 2,
            }}
          >
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}