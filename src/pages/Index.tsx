import { Outlet } from "react-router-dom";
import Layout from "../components/layout/Layout";

export default function Index(){
    return (
        <Layout title="" >
            <Outlet />
        </Layout>
    );
}