import {Route, Routes} from "react-router";
import HomePage from "@/routes";
import RootLayout from "@/components/layout/root-layout.tsx";


export default function AppRouter() {
    return (
        <Routes>
            <Route element={<RootLayout />}>
                <Route index element={<HomePage />} />
            </Route>
        </Routes>
    );
}