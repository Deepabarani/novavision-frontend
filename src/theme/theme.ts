import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#19add2",
        },
        secondary: {
            main: "#9c27b0",
        },
        background: {
            default: "#f5f5f5",
        },
    },

    typography: {
        fontFamily: "Roboto, Arial, sans-serif",

        h4: {
            fontWeight: 600,
        },

        h5: {
            fontWeight: 500,
        },

        button: {
            textTransform: "none",
        },
    },

    shape: {
        borderRadius: 8,
    },
});

export default theme;