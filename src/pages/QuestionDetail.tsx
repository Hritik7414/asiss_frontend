import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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

interface Answer {
	_id: string;
	content: string;
	createdBy: {
		username: string;
		email: string;
	};
	createdAt: string;
}

const QuestionDetail: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [question, setQuestion] = useState<Question | null>(null);
	const [answers, setAnswers] = useState<Answer[]>([]);
	const [answerContent, setAnswerContent] = useState('');
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState('');

	useEffect(() => {
		fetchQuestion();
		fetchAnswers();
	}, [id]);

	const fetchQuestion = async () => {
		try {
			const response = await api.get('/questions');
			const questionData = response.data.questions.find(
				(q: Question) => q._id === id
			);
			setQuestion(questionData);
		} catch (err: any) {
			setError('Failed to fetch question');
		} finally {
			setLoading(false);
		}
	};

	const fetchAnswers = async () => {
		try {
			const response = await api.get(`/answers/${id}`);
			setAnswers(response.data.answers);
		} catch (err: any) {
			console.error('Failed to fetch answers:', err);
		}
	};

	const handleSubmitAnswer = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setSubmitting(true);

		try {
			await api.post('/answers', {
				questionId: id,
				content: answerContent,
			});

			setAnswerContent('');
			fetchAnswers();
		} catch (err: any) {
			setError(
				err.response?.data?.message ||
				err.response?.data?.errors?.[0]?.msg ||
				'Failed to submit answer'
			);
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return (
			<div className="text-center py-8">
				<div className="text-xl text-gray-600">Loading question...</div>
			</div>
		);
	}

	if (!question) {
		return (
			<div className="text-center py-8">
				<div className="text-xl text-red-600 mb-4">Question not found</div>
				<button
					onClick={() => navigate('/questions')}
					className="text-blue-600 hover:text-blue-800"
				>
					Back to Questions
				</button>
			</div>
		);
	}

	return (
		<div className="max-w-4xl mx-auto">
			<button
				onClick={() => navigate('/questions')}
				className="text-blue-600 hover:text-blue-800 mb-4"
			>
				← Back to Questions
			</button>

			<div className="bg-white rounded-lg shadow-md p-6 mb-6">
				<h1 className="text-3xl font-bold text-gray-800 mb-4">
					{question.title}
				</h1>
				<p className="text-gray-700 mb-4 whitespace-pre-wrap">
					{question.description}
				</p>
				<div className="flex items-center justify-between">
					<div className="flex flex-wrap gap-2">
						{question.tags.map((tag) => (
							<span
								key={tag}
								className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded"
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
			</div>

			<div className="bg-white rounded-lg shadow-md p-6 mb-6">
				<h2 className="text-2xl font-bold text-gray-800 mb-4">
					Answers ({answers.length})
				</h2>

				{error && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
						{error}
					</div>
				)}

				<form onSubmit={handleSubmitAnswer} className="mb-6">
					<label
						htmlFor="answer"
						className="block text-gray-700 text-sm font-bold mb-2"
					>
						Your Answer
					</label>
					<textarea
						id="answer"
						value={answerContent}
						onChange={(e) => setAnswerContent(e.target.value)}
						required
						minLength={5}
						rows={4}
						placeholder="Write your answer here..."
						className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
					/>
					<button
						type="submit"
						disabled={submitting}
						className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
					>
						{submitting ? 'Submitting...' : 'Submit Answer'}
					</button>
				</form>

				{answers.length === 0 ? (
					<div className="text-center py-8 text-gray-500">
						No answers yet. Be the first to answer!
					</div>
				) : (
					<div className="space-y-4">
						{answers.map((answer) => (
							<div
								key={answer._id}
								className="border-l-4 border-blue-500 pl-4 py-2"
							>
								<p className="text-gray-700 mb-2 whitespace-pre-wrap">
									{answer.content}
								</p>
								<div className="text-sm text-gray-500">
									<span>By {answer.createdBy.username}</span>
									<span className="ml-2">
										{new Date(answer.createdAt).toLocaleDateString()}
									</span>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
};

export default QuestionDetail;

