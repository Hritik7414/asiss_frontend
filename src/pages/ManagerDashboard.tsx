import React, { useState, useEffect } from 'react';
import api from '../utils/api';

interface Question {
	_id: string;
	title: string;
	description: string;
	tags: string[];
}

interface Insight {
	_id: string;
	questionId: Question;
	summary: string;
	createdBy: {
		username: string;
		email: string;
	};
	createdAt: string;
}

const ManagerDashboard: React.FC = () => {
	const [insights, setInsights] = useState<Insight[]>([]);
	const [questions, setQuestions] = useState<Question[]>([]);
	const [selectedQuestionId, setSelectedQuestionId] = useState('');
	const [summary, setSummary] = useState('');
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		fetchInsights();
		fetchQuestions();
	}, []);

	const fetchInsights = async () => {
		try {
			const response = await api.get('/insights');
			setInsights(response.data.insights);
		} catch (err: any) {
			setError('Failed to fetch insights');
		} finally {
			setLoading(false);
		}
	};

	const fetchQuestions = async () => {
		try {
			const response = await api.get('/questions');
			setQuestions(response.data.questions);
		} catch (err: any) {
			console.error('Failed to fetch questions:', err);
		}
	};

	const handleSubmitInsight = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setSubmitting(true);

		try {
			await api.post('/insights', {
				questionId: selectedQuestionId,
				summary,
			});

			setSelectedQuestionId('');
			setSummary('');
			fetchInsights();
		} catch (err: any) {
			setError(
				err.response?.data?.message ||
				err.response?.data?.errors?.[0]?.msg ||
				'Failed to create insight'
			);
		} finally {
			setSubmitting(false);
		}
	};

	// Get questions without insights
	const questionsWithoutInsights = questions.filter(
		(q) => !insights.some((i) => i.questionId._id === q._id)
	);

	if (loading) {
		return (
			<div className="text-center py-8">
				<div className="text-xl text-gray-600">Loading dashboard...</div>
			</div>
		);
	}

	return (
		<div>
			<h1 className="text-3xl font-bold text-gray-800 mb-6">
				Manager Dashboard
			</h1>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Create Insight Form */}
				<div className="bg-white rounded-lg shadow-md p-6">
					<h2 className="text-2xl font-bold text-gray-800 mb-4">
						Create Insight
					</h2>

					{error && (
						<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
							{error}
						</div>
					)}

					<form onSubmit={handleSubmitInsight}>
						<div className="mb-4">
							<label
								htmlFor="question"
								className="block text-gray-700 text-sm font-bold mb-2"
							>
								Select Question *
							</label>
							<select
								id="question"
								value={selectedQuestionId}
								onChange={(e) => setSelectedQuestionId(e.target.value)}
								required
								className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							>
								<option value="">Choose a question...</option>
								{questionsWithoutInsights.map((question) => (
									<option key={question._id} value={question._id}>
										{question.title}
									</option>
								))}
							</select>
							{questionsWithoutInsights.length === 0 && (
								<p className="text-sm text-gray-500 mt-2">
									All questions have insights
								</p>
							)}
						</div>

						<div className="mb-6">
							<label
								htmlFor="summary"
								className="block text-gray-700 text-sm font-bold mb-2"
							>
								Summary *
							</label>
							<textarea
								id="summary"
								value={summary}
								onChange={(e) => setSummary(e.target.value)}
								required
								minLength={10}
								rows={6}
								placeholder="Write a summary insight for this question..."
								className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
							/>
						</div>

						<button
							type="submit"
							disabled={submitting || questionsWithoutInsights.length === 0}
							className="w-full bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
						>
							{submitting ? 'Creating...' : 'Create Insight'}
						</button>
					</form>
				</div>

				{/* Insights List */}
				<div className="bg-white rounded-lg shadow-md p-6">
					<h2 className="text-2xl font-bold text-gray-800 mb-4">
						All Insights ({insights.length})
					</h2>

					{insights.length === 0 ? (
						<div className="text-center py-8 text-gray-500">
							No insights created yet.
						</div>
					) : (
						<div className="space-y-4 max-h-96 overflow-y-auto">
							{insights.map((insight) => (
								<div
									key={insight._id}
									className="border-l-4 border-purple-500 pl-4 py-2 bg-purple-50 rounded"
								>
									<h3 className="font-bold text-gray-800 mb-2">
										{insight.questionId.title}
									</h3>
									<p className="text-gray-700 mb-2 whitespace-pre-wrap">
										{insight.summary}
									</p>
									<div className="text-sm text-gray-500">
										<span>By {insight.createdBy.username}</span>
										<span className="ml-2">
											{new Date(insight.createdAt).toLocaleDateString()}
										</span>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default ManagerDashboard;

