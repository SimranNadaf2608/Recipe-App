import React, { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";

const STORAGE_KEY = "app_profile_v1";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zip: "",
  country: "",
  bio: "",
  avatar: null, // DataURL when uploaded
};

export default function Profile() {
  const [profile, setProfile] = useState(null); // null = not created yet
  const [draft, setDraft] = useState(emptyProfile);
  const [avatar, setAvatar] = useState(null);
  const [editing, setEditing] = useState(true);
  const fileRef = useRef(null);

  // Load saved profile on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        setProfile(saved);
        setDraft(saved);
        setAvatar(saved.avatar || null);
        setEditing(false);
      } else {
        setEditing(true);
      }
    } catch {
      setEditing(true);
    }
  }, []);

  // Helpers
  const startEdit = () => {
    setDraft(profile || emptyProfile);
    setAvatar(profile?.avatar || null);
    setEditing(true);
  };

  const cancelEdit = () => {
    if (profile) {
      setDraft(profile);
      setAvatar(profile.avatar || null);
      setEditing(false);
    } else {
      setDraft(emptyProfile);
      setAvatar(null);
      setEditing(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const next = { ...draft, avatar };
    setProfile(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile(null);
    setDraft(emptyProfile);
    setAvatar(null);
    setEditing(true); // back to create form
  };

  const onPickImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result);
    reader.readAsDataURL(file);
  };

  const deleteImage = () => {
    setAvatar(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const Title = profile?.name?.trim()
    ? profile.name.trim()
    : "My Profile";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        pt: 10, // space for your fixed header (no header bar added here)
        pb: 6,
        px: 2,
        background:
          "linear-gradient(135deg, #eef5ff 0%, #f1fff2 100%)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
      }}
    >
      <Card
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 920,
          borderRadius: 4,
          overflow: "hidden",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,1) 100%)",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: { xs: 3, md: 4 },
            py: 3,
            background:
              "linear-gradient(90deg, #84fab0 0%, #8fd3f4 100%)",
            color: "#073b4c",
          }}
        >
          <Typography variant="h4" fontWeight={800}>
            {editing ? (profile ? "Edit Profile" : "Create Your Profile") : Title}
          </Typography>
          {!editing && profile?.email && (
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {profile.email}
            </Typography>
          )}
        </Box>

        <CardContent sx={{ px: { xs: 3, md: 4 }, py: 4 }}>
          {/* Avatar + Image Actions */}
          <Stack alignItems="center" spacing={2} mb={3}>
            <Avatar
              src={avatar || undefined}
              sx={{ width: 120, height: 120, fontSize: 40, bgcolor: "#cfd8dc" }}
            >
              {!avatar && (draft.name?.[0]?.toUpperCase() || "U")}
            </Avatar>

            <Stack direction="row" spacing={1}>
              <input
                type="file"
                ref={fileRef}
                accept="image/*"
                hidden
                onChange={onPickImage}
              />
              <Button
                variant="contained"
                startIcon={<PhotoCameraIcon />}
                onClick={() => fileRef.current?.click()}
              >
                {avatar ? "Change Image" : "Upload Image"}
              </Button>
              {avatar && (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={deleteImage}
                >
                  Delete
                </Button>
              )}
            </Stack>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {/* CONTENT */}
          {editing ? (
            // EDIT / CREATE FORM  — full-width vertical fields
            <Stack spacing={2} sx={{ "& .MuiTextField-root": { width: "100%" } }}>
              <TextField
                label="Full Name"
                name="name"
                value={draft.name}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                value={draft.email}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Phone"
                name="phone"
                value={draft.phone}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Date of Birth"
                name="dob"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={draft.dob}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Address Line 1"
                name="address1"
                value={draft.address1}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Address Line 2"
                name="address2"
                value={draft.address2}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="City"
                name="city"
                value={draft.city}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="State"
                name="state"
                value={draft.state}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Postal / ZIP"
                name="zip"
                value={draft.zip}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Country"
                name="country"
                value={draft.country}
                onChange={handleChange}
                size="medium"
                fullWidth
              />
              <TextField
                label="Bio"
                name="bio"
                value={draft.bio}
                onChange={handleChange}
                size="medium"
                fullWidth
                multiline
                rows={3}
              />

              <Stack direction="row" spacing={2} mt={1} justifyContent="flex-end">
                <Button
                  variant="outlined"
                  startIcon={<CloseIcon />}
                  onClick={cancelEdit}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<SaveIcon />}
                  onClick={handleSave}
                >
                  Save
                </Button>
              </Stack>
            </Stack>
          ) : (
            // READ-ONLY VIEW
            <Stack spacing={2}>
              <Item label="Name" value={profile?.name} />
              <Item label="Email" value={profile?.email} />
              <Item label="Phone" value={profile?.phone} />
              <Item label="Date of Birth" value={profile?.dob} />
              <Item
                label="Address"
                value={[
                  profile?.address1,
                  profile?.address2,
                  [profile?.city, profile?.state, profile?.zip].filter(Boolean).join(", "),
                  profile?.country,
                ]
                  .filter(Boolean)
                  .join("\n")}
                multiline
              />
              <Item label="Bio" value={profile?.bio} multiline />

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
                <Button
                  variant="contained"
                  startIcon={<EditIcon />}
                  onClick={startEdit}
                >
                  Edit Profile
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<LogoutIcon />}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </Stack>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

/** Small helper to render read-only rows nicely */
function Item({ label, value, multiline = false }) {
  return (
    <Box>
      <Typography variant="overline" sx={{ color: "text.secondary" }}>
        {label}
      </Typography>
      <Typography
        variant="body1"
        sx={{
          whiteSpace: multiline ? "pre-line" : "normal",
          wordBreak: "break-word",
          mt: 0.5,
        }}
      >
        {value || "—"}
      </Typography>
      <Divider sx={{ mt: 1.5, mb: 1.5, opacity: 0.4 }} />
    </Box>
  );
}
