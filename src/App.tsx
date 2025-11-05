import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import QuestionFeed from './pages/QuestionFeed';
import AskQuestion from './pages/AskQuestion';
import QuestionDetail from './pages/QuestionDetail';
import ManagerDashboard from './pages/ManagerDashboard';

function App() {
	return (
		<AuthProvider>
			<Router>
				<div className="min-h-screen bg-gray-50">
					<Navbar />
					<div className="container mx-auto px-4 py-8">
						<Routes>
							<Route path="/login" element={<Login />} />
							<Route path="/register" element={<Register />} />
							<Route
								path="/questions"
								element={
									<PrivateRoute>
										<QuestionFeed />
									</PrivateRoute>
								}
							/>
							<Route
								path="/ask"
								element={
									<PrivateRoute>
										<AskQuestion />
									</PrivateRoute>
								}
							/>
							<Route
								path="/question/:id"
								element={
									<PrivateRoute>
										<QuestionDetail />
									</PrivateRoute>
								}
							/>
							<Route
								path="/dashboard"
								element={
									<PrivateRoute requireManager>
										<ManagerDashboard />
									</PrivateRoute>
								}
							/>
							<Route path="/" element={<Navigate to="/questions" replace />} />
						</Routes>
					</div>
				</div>
			</Router>
		</AuthProvider>
	);
}

export default App;

