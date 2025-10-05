import { useState } from "react";
import "./input.css";

const Input = ({ newTodo, setNewTodo, addTodo }) => {
	const [showOptions, setShowOptions] = useState(false);
	const [selectedPriority, setSelectedPriority] = useState('medium');
	const [selectedCategory, setSelectedCategory] = useState('personal');
	const [selectedDueDate, setSelectedDueDate] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (newTodo.trim()) {
			addTodo(newTodo, selectedPriority, selectedCategory, selectedDueDate || null);
			setShowOptions(false);
			setSelectedDueDate('');
		}
	};

	const handleInputChange = (e) => {
		const value = e.target.value;
		// Capitalize first letter
		const capitalizedValue = value.charAt(0).toUpperCase() + value.slice(1);
		setNewTodo(capitalizedValue);
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			if (newTodo.trim()) {
				addTodo(newTodo, selectedPriority, selectedCategory, selectedDueDate || null);
				setShowOptions(false);
				setSelectedDueDate('');
			}
		} else if (e.key === 'Escape') {
			setShowOptions(false);
		}
	};

	const handleQuickAdd = (text, priority = 'medium', category = 'personal') => {
		addTodo(text, priority, category, null);
	};

	const quickTodos = [
		{ text: "Buy groceries", priority: "medium", category: "personal" },
		{ text: "Go to the gym", priority: "high", category: "health" },
		{ text: "Feed the cats", priority: "medium", category: "personal" },
		{ text: "Check emails", priority: "medium", category: "work" },
		{ text: "Plan weekend", priority: "low", category: "personal" },
		{ text: "Take a nap", priority: "low", category: "health" }
	];

	return (
		<div className="input-section">
			<form className="input-wrapper" onSubmit={handleSubmit}>
				<div className="input-container">
					<input 
						type="text" 
						className="input" 
						name="todo" 
						placeholder="What needs to be done?" 
						value={newTodo}
						onChange={handleInputChange}
						onKeyDown={handleKeyDown}
						onFocus={() => setShowOptions(true)}
						autoFocus
						spellCheck="false"
					/>
					<button 
						type="submit" 
						className="add-button" 
						disabled={!newTodo.trim()}
					>
						<svg className="add-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M12 5V19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
							<path d="M5 12H19" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
						</svg>
					</button>
				</div>

				{showOptions && (
					<div className="input-options">
						<div className="option-group">
							<label>Priority:</label>
							<div className="priority-options">
								{['low', 'medium', 'high'].map(priority => (
									<button
										key={priority}
										type="button"
										className={`priority-btn ${selectedPriority === priority ? 'active' : ''}`}
										onClick={() => setSelectedPriority(priority)}
									>
										<span className={`priority-dot ${priority}`}></span>
										{priority}
									</button>
								))}
							</div>
						</div>

						<div className="option-group">
							<label>Category:</label>
							<div className="category-options">
								{['personal', 'work', 'health', 'shopping'].map(category => (
									<button
										key={category}
										type="button"
										className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
										onClick={() => setSelectedCategory(category)}
									>
										{category}
									</button>
								))}
							</div>
						</div>

						<div className="option-group">
							<label>Due Date (Optional):</label>
							<div className="date-input-container">
								<input
									type="date"
									className="date-input"
									value={selectedDueDate}
									onChange={(e) => setSelectedDueDate(e.target.value)}
									min={new Date().toISOString().split('T')[0]}
								/>
								{selectedDueDate && (
									<button
										type="button"
										className="clear-date-btn"
										onClick={() => setSelectedDueDate('')}
										title="Clear due date"
									>
										×
									</button>
								)}
							</div>
						</div>
					</div>
				)}
			</form>

			{!newTodo && (
				<div className="quick-add-section">
					<h4>Quick add:</h4>
					<div className="quick-todos">
						{quickTodos.map((todo, index) => (
							<button
								key={index}
								className="quick-todo-btn"
								onClick={() => handleQuickAdd(todo.text, todo.priority, todo.category)}
							>
								<span className={`priority-dot ${todo.priority}`}></span>
								{todo.text}
								<span className="category-tag">{todo.category}</span>
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
};

export default Input;
