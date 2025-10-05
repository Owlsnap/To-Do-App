# 📋 Anydo-Style Todo App

A modern, feature-rich todo application built with React and Vite, inspired by Anydo's clean design and functionality.

## ✨ Features

### 🎯 **Core Functionality**
- ✅ Create, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Persistent storage using localStorage
- ✅ Real-time search and filtering

### 🏷️ **Organization System**
- **Priority Levels**: High, Medium, Low with color-coded indicators
- **Categories**: Personal, Work, Health, Shopping
- **Due Dates**: Set and edit due dates with date picker
- **Smart Filtering**: Filter by status, priority, category, or search text

### 🎨 **Modern UI/UX**
- **Glassmorphism Design**: Modern translucent effects with backdrop blur
- **50/50 Layout**: Clean split between controls and todo list
- **Custom Scrollbars**: Styled scrollbars for better visual consistency
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Professional Icons**: Custom SVG icons throughout the interface
- **Responsive Design**: Works seamlessly on desktop and mobile

### 🔧 **Enhanced Experience**
- **Auto-capitalization**: First letter automatically capitalized
- **Spell Check Disabled**: No browser suggestions on input fields
- **Quick Add Options**: Pre-defined todo templates
- **Prominent Input**: Featured input section for easy todo creation
- **Visual Feedback**: Loading states, hover effects, and status indicators

## 🚀 **Tech Stack**

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with modern features (backdrop-filter, CSS Grid, Flexbox)
- **Local Storage** - Client-side data persistence
- **ESLint** - Code quality and consistency

## 📁 **Project Structure**

```
src/
├── components/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Global styles and layout
│   ├── input.jsx        # Todo input with options
│   ├── input.css        # Input component styles
│   ├── item.jsx         # Individual todo item
│   ├── item.css         # Todo item styles
│   ├── List.jsx         # Todo list container
│   └── list.css         # List component styles
├── index.css            # Global CSS variables and base styles
└── main.jsx             # Application entry point
```

## 🛠️ **Installation & Setup**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 💡 **Key Features Explained**

### Date Management
- **Creation**: Set due dates when creating new todos
- **Editing**: Modify due dates inline when editing todos
- **Display**: Visual date indicators with smart formatting
- **Validation**: Prevents selecting past dates

### Priority System
- **Visual Indicators**: Color-coded priority bars (red, yellow, green)
- **Smart Filtering**: Filter todos by priority level
- **Quick Selection**: Easy priority selection during creation/editing

### Advanced Filtering
- **Text Search**: Real-time search across todo titles
- **Status Filter**: Show all, active, or completed todos
- **Priority Filter**: Filter by specific priority levels
- **Category Filter**: Organize by personal, work, health, or shopping

## 🎨 **Design Philosophy**

This todo app was redesigned from a basic first project into a professional-grade application that rivals commercial todo apps. The design emphasizes:

- **Visual Hierarchy**: Clear distinction between different UI elements
- **Modern Aesthetics**: Glassmorphism effects and contemporary styling
- **User Experience**: Intuitive interactions and smooth animations
- **Professional Polish**: Attention to detail in every interaction

## 📱 **Responsive Design**

The app is fully responsive and provides an optimal experience across:
- **Desktop**: Full-featured interface with hover effects
- **Tablet**: Adapted layout maintaining all functionality
- **Mobile**: Touch-optimized interactions and simplified navigation

## 🚀 **Performance**

- **Fast Loading**: Optimized bundle size with Vite
- **Smooth Animations**: 60fps transitions and hover effects
- **Local Storage**: Instant data persistence without server delays
- **Efficient Rendering**: React hooks for optimal re-renders

## 🔮 **Future Enhancements**

Potential features for future versions:
- Cloud synchronization
- Collaboration features
- Advanced recurring task support
- Dark/light theme toggle
- Export/import functionality
- Task templates and automation

## 📄 **License**

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by [Your Name]**  
*A portfolio project demonstrating modern React development and UI/UX design skills*
