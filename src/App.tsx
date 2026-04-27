import {ThemeProvider} from '@mui/material'
import {theme} from './theme'
import {AppRoutes} from "@routes/index";
import {TaskProvider} from "@context/TaskContext";

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <TaskProvider>
                <AppRoutes />
            </TaskProvider>
        </ThemeProvider>
    )
}
