import './App.css';
import { useEffect, useState } from 'react';
import Input from './input';
import List from './List';

function App() {
	const [newTodo, setNewTodo] = useState('');
	const [todos, setTodos] = useState([]);
	const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
	const [priorityFilter, setPriorityFilter] = useState('all');
	const [categoryFilter, setCategoryFilter] = useState('all');
	const [searchQuery, setSearchQuery] = useState('');
	const [loading] = useState(false);

	// Generate unique ID for todos
	const generateId = () => Date.now() + Math.random();

	// Load todos from localStorage on component mount
	useEffect(() => {
		const savedTodos = localStorage.getItem('anydo-todos');
		if (savedTodos) {
			setTodos(JSON.parse(savedTodos));
		} else {
			// Initialize with a few sample todos for better first impression
			const sampleTodos = [
				{
					id: generateId(),
					text: "Welcome to your new todo app! 🎉",
					completed: false,
					priority: 'high',
					category: 'personal',
					createdAt: new Date().toISOString(),
					dueDate: null
				},
				{
					id: generateId(),
					text: "Try adding a new todo below",
					completed: false,
					priority: 'medium',
					category: 'personal',
					createdAt: new Date().toISOString(),
					dueDate: null
				}
			];
			setTodos(sampleTodos);
			localStorage.setItem('anydo-todos', JSON.stringify(sampleTodos));
		}
	}, []);

	// Save todos to localStorage whenever todos change
	useEffect(() => {
		if (todos.length > 0) {
			localStorage.setItem('anydo-todos', JSON.stringify(todos));
		}
	}, [todos]);

	const addTodo = (text, priority = 'medium', category = 'personal', dueDate = null) => {
		const newTodo = {
			id: generateId(),
			text,
			completed: false,
			priority,
			category,
			createdAt: new Date().toISOString(),
			dueDate
		};
		setTodos([newTodo, ...todos]);
	};	const toggleTodo = (id) => {
		setTodos(todos.map(todo => 
			todo.id === id ? { ...todo, completed: !todo.completed } : todo
		));
	};

	const deleteTodo = (id) => {
		setTodos(todos.filter(todo => todo.id !== id));
	};

	const updateTodo = (id, updates) => {
		setTodos(todos.map(todo => 
			todo.id === id ? { ...todo, ...updates } : todo
		));
	};

	const clearCompleted = () => {
		setTodos(todos.filter(todo => !todo.completed));
	};

	// Filter todos based on current filters
	const filteredTodos = todos.filter(todo => {
		// Status filter
		let statusMatch = true;
		switch (filter) {
			case 'active':
				statusMatch = !todo.completed;
				break;
			case 'completed':
				statusMatch = todo.completed;
				break;
			default:
				statusMatch = true;
		}

		// Priority filter
		const priorityMatch = priorityFilter === 'all' || todo.priority === priorityFilter;
		
		// Category filter
		const categoryMatch = categoryFilter === 'all' || todo.category === categoryFilter;
		
		// Search query filter
		const searchMatch = searchQuery === '' || 
			todo.text.toLowerCase().includes(searchQuery.toLowerCase());

		return statusMatch && priorityMatch && categoryMatch && searchMatch;
	});

	const activeTodoCount = todos.filter(todo => !todo.completed).length;
	const completedTodoCount = todos.filter(todo => todo.completed).length;

	return (
		<div className="App">
			<div className="app-container">
				{/* Left Panel - Controls */}
				<div className="left-panel">
					<div className='header'>
						<div className='user-greeting'>
							<svg className="user-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
								<path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
							Hello Alex
						</div>
						<div className="app-title">My Tasks</div>
						<div className="stats">
							<span className="stat-item">{activeTodoCount} active</span>
							{completedTodoCount > 0 && (
								<span className="stat-item">{completedTodoCount} completed</span>
							)}
						</div>
					</div>

					{/* Prominent Add Todo Input */}
					<div className="prominent-input-section">
						<Input 
							newTodo={newTodo} 
							setNewTodo={setNewTodo} 
							addTodo={addTodo} 
						/>
					</div>

					{/* Filter Todos Section */}
					<div className="filter-todos-section">
						<div className="search-container">
							<input
								type="text"
								className="search-input"
								placeholder="Search todos..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								autoComplete="off"
								autoCapitalize="on"
								spellCheck="false"
							/>
							<svg className="search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
								<path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="#95a5a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
						</div>

						<div className="filters-container">
							<div className="filters">
								<button 
									className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
									onClick={() => setFilter('all')}
								>
									All
								</button>
								<button 
									className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
									onClick={() => setFilter('active')}
								>
									Active
								</button>
								<button 
									className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
									onClick={() => setFilter('completed')}
								>
									Completed
								</button>
							</div>

							<div className="advanced-filters">
								<select 
									className="filter-select"
									value={priorityFilter}
									onChange={(e) => setPriorityFilter(e.target.value)}
								>
									<option value="all">All Priorities</option>
									<option value="high">High Priority</option>
									<option value="medium">Medium Priority</option>
									<option value="low">Low Priority</option>
								</select>

								<select 
									className="filter-select"
									value={categoryFilter}
									onChange={(e) => setCategoryFilter(e.target.value)}
								>
									<option value="all">All Categories</option>
									<option value="personal">Personal</option>
									<option value="work">Work</option>
									<option value="health">Health</option>
									<option value="shopping">Shopping</option>
								</select>
							</div>
						</div>
					</div>



					{completedTodoCount > 0 && (
						<div className="actions">
							<button className="clear-completed-btn" onClick={clearCompleted}>
								Clear {completedTodoCount} completed
							</button>
						</div>
					)}
				</div>

				{/* Right Panel - Todo List */}
				<div className="right-panel">
					<List 
						todos={filteredTodos} 
						toggleTodo={toggleTodo}
						deleteTodo={deleteTodo}
						updateTodo={updateTodo}
						loading={loading} 
					/>
				</div>
			</div>
		</div>
	);
}

export default App;
