import Item from './item';
import './list.css';

const List = ({ todos, toggleTodo, deleteTodo, updateTodo, loading }) => {
	if (loading) {
		return (
			<div className="todo-list">
				<div className="loading-container">
					<div className="loading-spinner"></div>
					<p>Loading your tasks...</p>
				</div>
			</div>
		);
	}

	if (todos.length === 0) {
		return (
			<div className="empty-state">
				<div className="empty-icon">
					<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M9 11H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<path d="M9 15H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<path d="M14 3V7C14 7.26522 14.1054 7.51957 14.2929 7.70711C14.4804 7.89464 14.7348 8 15 8H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
						<path d="M6 3H14L20 9V19C20 19.5304 19.7893 20.0391 19.4142 20.4142C19.0391 20.7893 18.5304 21 18 21H6C5.46957 21 4.96086 20.7893 4.58579 20.4142C4.21071 20.0391 4 19.5304 4 19V5C4 4.46957 4.21071 3.96086 4.58579 3.58579C4.96086 3.21071 5.46957 3 6 3V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				</div>
				<h3>No tasks found</h3>
				<p>Add a task above to get started!</p>
			</div>
		);
	}

	return (
		<div className="todo-list">
			{todos.map((todo) => (
				<Item 
					key={todo.id}
					todo={todo}
					toggleTodo={toggleTodo}
					deleteTodo={deleteTodo}
					updateTodo={updateTodo}
				/>
			))}
		</div>
	);
};

export default List;
