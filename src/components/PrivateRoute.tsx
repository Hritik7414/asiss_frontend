import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface PrivateRouteProps {
	children: React.ReactNode;
	requireManager?: boolean;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({
	children,
	requireManager = false,
}) => {
	const { user, loading } = useAuth();

	if (loading) {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="text-xl">Loading...</div>
			</div>
		);
	}

	if (!user) {
		return <Navigate to="/login" replace />;
	}

	if (requireManager && user.role !== 'manager') {
		return (
			<div className="flex items-center justify-center min-h-screen">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-red-600 mb-4">
						Access Denied
					</h2>
					<p className="text-gray-600">
						You need manager privileges to access this page.
					</p>
				</div>
			</div>
		);
	}

	return <>{children}</>;
};

export default PrivateRoute;

