import {
    Box,
    Button,
    Container, InputAdornment,
    Paper,
    TextField,
    Typography,
    IconButton
} from "@mui/material";
import {useState} from "react";
import {Visibility, VisibilityOff} from "@mui/icons-material";
import {useLogin} from "../../hooks/useLogin.ts";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../context/AuthContext.tsx";

const LoginPage = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [usernameError, setUsernameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const loginMutation = useLogin();
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleLogin: React.FormEventHandler<HTMLFormElement> = async (event) => {

        event.preventDefault();

        setUsernameError("");
        setPasswordError("");

        let isValid = true;

        if (!username.trim()) {
            setUsernameError("username is required");
            isValid = false;
        }

        if (!password.trim()) {
            setPasswordError("Password is required");
            isValid = false;
        }

        if (!isValid) {
            return;
        }

     loginMutation.mutate(
            { username, password },
            {
                onSuccess: (data) => {
                    setUser(data);
                    navigate("/dashboard");
                },
            }
        );
    };

    return (
        <Container maxWidth="sm">
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <Paper
                    elevation={4}
                    sx={{
                        width: "100%",
                        p: 4,
                        borderRadius: 3,
                    }}
                >
                    <Typography
                        variant="h4"
                        align="center"
                        gutterBottom
                    >
                        NovaVision
                    </Typography>

                    <Typography
                        variant="body1"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 4 }}
                    >
                        Eye Hospital Management System
                    </Typography>

                    <Box
                        component="form"
                        noValidate
                        onSubmit={handleLogin}
                    >
                        <TextField
                            fullWidth
                            label="username"
                            margin="normal"
                            value={username}
                            onChange={(event) => {
                                setUsername(event.target.value);
                                setUsernameError("");
                            }}
                            error={!!usernameError}
                            helperText={usernameError}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            margin="normal"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value);
                                setPasswordError("");
                            }}
                            error={!!passwordError}
                            helperText={passwordError}
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShowPassword(!showPassword)}
                                                edge="end"
                                            >
                                                {showPassword ? <VisibilityOff /> : <Visibility />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            type="submit"
                            sx={{ mt: 3 }}
                        >
                            Login
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default LoginPage;