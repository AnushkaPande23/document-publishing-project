import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert
} from "@mui/material";
import { api } from "../../api/axios";

export default function ResetPassword() {
  const { token } = useParams(); // URL madhun token gheto
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    try {
      const { data } = await api.post(`/auth/reset-password/${token}`, {
        password
      });

      setMsg(data.message);

      // 2 sec nantar login la redirect
      setTimeout(() => {
        navigate("/admin/login");
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Card sx={{ width: 400 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Reset Password
          </Typography>

          {msg && <Alert severity="success">{msg}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="New Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ my: 2 }}
              required
            />

            <Button fullWidth variant="contained" type="submit">
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}