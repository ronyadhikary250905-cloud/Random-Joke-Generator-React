# 😂 Random Joke Generator – React.js

A fun and interactive **Random Joke Generator** built using React.js and the JokeAPI. This project fetches random jokes dynamically and displays them in a clean, user-friendly interface.

Developed as part of my React.js learning journey to practice React Hooks, API integration, event handling, and state management.

## 🚀 Features

- 😂 Generate random jokes with a single click.
- 🌐 Fetch jokes dynamically using JokeAPI.
- ⚛️ Built with React Functional Components.
- 🔄 Automatic joke fetching when the application loads.
- ⏳ Loading state while fetching jokes.
- ⚠️ Error handling for API failures.
- 🚫 Filters inappropriate joke categories and content.
- 📱 Responsive and user-friendly interface.
- 🔁 Supports both single-line and two-part jokes.

## 🛠️ Technologies Used

- **React.js** – Building interactive user interfaces.
- **JavaScript (ES6+)** – Application logic.
- **HTML5** – Structuring the application.
- **CSS3** – Styling and responsive design.
- **Vite** – Frontend development and build tool.
- **JokeAPI** – Fetching random jokes.

## 📚 React Concepts Practiced

| Concept | Implementation |
|---|---|
| `useState()` | Managing joke, loading, and error states. |
| `useEffect()` | Fetching a joke when the component loads. |
| `useCallback()` | Memoizing the joke-fetching function. |
| Event Handling | Fetching a new joke on button click. |
| Conditional Rendering | Displaying jokes, loading messages, and errors. |
| Fetch API | Making HTTP requests to JokeAPI. |
| Async/Await | Handling asynchronous operations. |
| Error Handling | Managing API and network errors. |

## 📂 Project Structure

```text
Random-Joke-Generator-React/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── Joke.jsx
│   ├── Joke.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Random-Joke-Generator-React
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

## 🌐 API Integration

This project uses **JokeAPI** to fetch random jokes.

API Endpoint:

```text
https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,racist,sexist,explicit
```

The API supports two types of jokes:

- **Single:** Displays the joke in one part.
- **Twopart:** Displays a setup followed by a punchline.

Official API Documentation: https://jokeapi.dev/

## 🎯 Learning Outcomes

Through this project, I practiced:

- Understanding React Hooks and their practical applications.
- Managing component state using `useState()`.
- Working with side effects using `useEffect()`.
- Optimizing function references using `useCallback()`.
- Integrating external APIs into React applications.
- Handling asynchronous operations and errors.
- Building interactive and reusable UI components.

## 👨‍💻 About Me

I'm continuously learning and exploring **Full-Stack Development and Artificial Intelligence & Machine Learning**.

I believe in learning by building projects and improving my development skills through practical implementation.

**GitHub:** [Rony Adhikary](https://github.com/ronyadhikary250905-cloud)

---

⭐ If you find this project interesting, feel free to explore the repository!

**Keep Learning | Keep Building | Keep Growing 🚀**
