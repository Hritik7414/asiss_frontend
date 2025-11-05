import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';

interface Question {
	_id: string;
	title: string;
	description: string;
	tags: string[];
	createdBy: {
		username: string;
		email: string;
	};
	createdAt: string;
}

const QuestionFeed: React.FC = () => {
	const [questions, setQuestions] = useState<Question[]>([]);
	const [search, setSearch] = useState('');
	const [tagFilter, setTagFilter] = useState('');
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		fetchQuestions();
	}, [search, tagFilter]);

	const fetchQuestions = async () => {
		try {
			setLoading(true);
			const params: any = {};
			if (search) params.search = search;
			if (tagFilter) params.tag = tagFilter;

			const response = await api.get('/questions', { params });
			setQuestions(response.data.questions);
			setError('');
		} catch (err: any) {
			setError(err.response?.data?.message || 'Failed to fetch questions');
		} finally {
			setLoading(false);
		}
	};

	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value);
	};

	const handleTagClick = (tag: string) => {
		setTagFilter(tagFilter === tag ? '' : tag);
	};

	// Extract all unique tags
	const allTags = Array.from(
		new Set(questions.flatMap((q) => q.tags))
	).sort();

	return (
		<div>
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-3xl font-bold text-gray-800">Question Feed</h1>
				<Link
					to="/ask"
					className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 hover:shadow-md transition-all"
				>
					Ask Question
				</Link>
			</div>

			<div className="bg-white rounded-lg shadow-md p-6 mb-6">
				<div className="mb-4">
					<input
						type="text"
						placeholder="Search questions by title, description, or tag..."
						value={search}
						onChange={handleSearch}
						className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>

				{allTags.length > 0 && (
					<div className="mb-4">
						<p className="text-sm text-gray-600 mb-2">Filter by tags:</p>
						<div className="flex flex-wrap gap-2">
							{allTags.map((tag) => (
								<button
									key={tag}
									onClick={() => handleTagClick(tag)}
									className={`px-3 py-1 rounded-full text-sm transition-colors ${tagFilter === tag
											? 'bg-blue-600 text-white'
											: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
										}`}
								>
									{tag}
								</button>
							))}
							{tagFilter && (
								<button
									onClick={() => setTagFilter('')}
									className="px-3 py-1 rounded-full text-sm bg-red-200 text-red-700 hover:bg-red-300"
								>
									Clear Filter
								</button>
							)}
						</div>
					</div>
				)}
			</div>

			{error && (
				<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
					{error}
				</div>
			)}

			{loading ? (
				<div className="text-center py-8">
					<div className="text-xl text-gray-600">Loading questions...</div>
				</div>
			) : questions.length === 0 ? (
				<div className="text-center py-8 bg-white rounded-lg shadow-md">
					<p className="text-gray-600 text-lg">No questions found.</p>
					<Link
						to="/ask"
						className="text-blue-600 hover:text-blue-800 mt-2 inline-block"
					>
						Be the first to ask a question!
					</Link>
				</div>
			) : (
				<div className="space-y-4">
					{questions.map((question) => (
						<Link
							key={question._id}
							to={`/question/${question._id}`}
							className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
						>
							<h2 className="text-xl font-bold text-gray-800 mb-2">
								{question.title}
							</h2>
							<p className="text-gray-600 mb-4 line-clamp-2">
								{question.description}
							</p>
							<div className="flex items-center justify-between">
								<div className="flex flex-wrap gap-2">
									{question.tags.map((tag) => (
										<span
											key={tag}
											className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
										>
											{tag}
										</span>
									))}
								</div>
								<div className="text-sm text-gray-500">
									<span>By {question.createdBy.username}</span>
									<span className="ml-2">
										{new Date(question.createdAt).toLocaleDateString()}
									</span>
								</div>
							</div>
						</Link>
					))}
				</div>
			)}
		</div>
	);
};

export default QuestionFeed;

