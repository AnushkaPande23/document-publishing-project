import React, { useState } from "react";
import { Box, Card, CardContent, TextField, Button, Typography, Alert } from "@mui/material";
import { api } from "../../api/axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      setMsg(data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Error");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Card sx={{ width: 400 }}>
        <CardContent>
          <Typography variant="h5">Forgot Password</Typography>

          {msg && <Alert severity="success">{msg}</Alert>}
          {error && <Alert severity="error">{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ my: 2 }}
            />
            <Button fullWidth variant="contained" type="submit">
              Send Reset Link
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}