import {
    Box,
    Button,
    Container, InputAdornment,
    Paper,
    TextField,
    Typography,
    IconButton, CircularProgress
} from "@mui/material";
import {useState} from "react";
import {Visibility, VisibilityOff} from "@mui/icons-material";
import {useLogin} from "../../hooks/useLogin.ts";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../context/AuthContext.tsx";
import Alert from "@mui/material/Alert";
import axios from "axios";
import "./LoginPage.css"

const LoginPage = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");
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
        setLoginError("");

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
                onError: (error) => {
                    console.error(error);
                    if (axios.isAxiosError(error)) {

                        if (error.response?.status === 401 || error.response?.status === 400) {
                            setLoginError("Invalid username or password.");
                        } else if (!error.response) {
                            setLoginError("Unable to connect to the server.");
                        } else {
                            setLoginError("Something went wrong. Please try again.");
                        }

                    } else {
                        setLoginError("Something went wrong. Please try again.");
                    }
                }
            }
        );
    };

    return (
        <Container maxWidth="sm">
            <Box className="login-container">
                <Paper className="login-card" elevation={4}>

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
                        className="login-subtitle"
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
                            label="Username"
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
                                                onClick={() =>
                                                    setShowPassword(!showPassword)
                                                }
                                                edge="end"
                                            >
                                                {showPassword ? (
                                                    <VisibilityOff />
                                                ) : (
                                                    <Visibility />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        {loginError && (
                            <Alert severity="error" className="login-error">
                                {loginError}
                            </Alert>
                        )}

                        <Button
                            variant="contained"
                            size="large"
                            type="submit"
                            className="login-button"
                            disabled={loginMutation.isPending}
                        >
                            {loginMutation.isPending ? (
                                <CircularProgress size={24} />
                            ) : (
                                "Login"
                            )}
                        </Button>
                    </Box>

                </Paper>
            </Box>
        </Container>
    );
};

export default LoginPage;