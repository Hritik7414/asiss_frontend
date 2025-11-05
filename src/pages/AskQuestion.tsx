import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const AskQuestion: React.FC = () => {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [tags, setTags] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		try {
			const tagsArray = tags
				.split(',')
				.map((tag) => tag.trim())
				.filter((tag) => tag.length > 0);

			await api.post('/questions', {
				title,
				description,
				tags: tagsArray,
			});

			navigate('/questions');
		} catch (err: any) {
			setError(
				err.response?.data?.message ||
				err.response?.data?.errors?.[0]?.msg ||
				'Failed to create question'
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="max-w-2xl mx-auto">
			<h1 className="text-3xl font-bold text-gray-800 mb-6">Ask a Question</h1>

			<div className="bg-white rounded-lg shadow-md p-6">
				{error && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit}>
					<div className="mb-4">
						<label
							htmlFor="title"
							className="block text-gray-700 text-sm font-bold mb-2"
						>
							Title *
						</label>
						<input
							type="text"
							id="title"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							required
							minLength={5}
							placeholder="Enter a clear and concise title"
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div className="mb-4">
						<label
							htmlFor="description"
							className="block text-gray-700 text-sm font-bold mb-2"
						>
							Description *
						</label>
						<textarea
							id="description"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							required
							minLength={10}
							rows={6}
							placeholder="Provide detailed information about your question"
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div className="mb-6">
						<label
							htmlFor="tags"
							className="block text-gray-700 text-sm font-bold mb-2"
						>
							Tags (comma-separated)
						</label>
						<input
							type="text"
							id="tags"
							value={tags}
							onChange={(e) => setTags(e.target.value)}
							placeholder="e.g., javascript, react, nodejs"
							className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
						/>
						<p className="text-xs text-gray-500 mt-1">
							Separate tags with commas (optional)
						</p>
					</div>

					<div className="flex space-x-4">
						<button
							type="submit"
							disabled={loading}
							className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
						>
							{loading ? 'Posting...' : 'Post Question'}
						</button>
						<button
							type="button"
							onClick={() => navigate('/questions')}
							className="bg-gray-200 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
						>
							Cancel
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AskQuestion;

