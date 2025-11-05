import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	return (
		<nav className="bg-blue-600 text-white shadow-lg">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between h-16">
					<Link to="/questions" className="text-xl font-bold">
						Q&A App
					</Link>

					<div className="flex items-center space-x-4">
						{user ? (
							<>
								<Link
									to="/questions"
									className="hover:text-blue-200 transition-colors"
								>
									Questions
								</Link>
								<Link
									to="/ask"
									className="hover:text-blue-200 transition-colors"
								>
									Ask Question
								</Link>
								{user.role === 'manager' && (
									<Link
										to="/dashboard"
										className="hover:text-blue-200 transition-colors"
									>
										Dashboard
									</Link>
								)}
								<span className="text-blue-200">Welcome, {user.username}</span>
								<button
									onClick={handleLogout}
									className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded transition-colors"
								>
									Logout
								</button>
							</>
						) : (
							<>
								<Link
									to="/login"
									className="hover:text-blue-200 transition-colors"
								>
									Login
								</Link>
								<Link
									to="/register"
									className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded transition-colors"
								>
									Register
								</Link>
							</>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;

