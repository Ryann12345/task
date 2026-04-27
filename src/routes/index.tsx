import {FC} from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import {KanbanBoard} from "@pages/KanbanBoard";

export const AppRoutes: FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<KanbanBoard />} />
                <Route path="*" element={<KanbanBoard />} />
            </Routes>
        </Router>
    );
};
