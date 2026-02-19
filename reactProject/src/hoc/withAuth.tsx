import { Navigate } from "react-router-dom";

const withAuth = (WrappedComponent: React.ComponentType) => {
    return (props: any) => {
        const token = localStorage.getItem("token");

        if (!token) {
            return <Navigate to="/" replace />;
        }

        return <WrappedComponent {...props} />;
    };
};

export default withAuth;
    