const quiz = {
    questions: [
        {
            question: "What is the primary purpose of React",
            options: [
                "Backend development",
                "Building user interfaces",
                "Database management",
                "Network security",
            ],
            correctOption: 1,
            points: 10,
        },
        {
            question: "Which of the following is a feature of React",
            options: [
                "Two-way data binding",
                "Virtual DOM",
                "Inline SQL queries",
                "Server-side scripting",
            ],
            correctOption: 1,
            points: 10,
        },
        {
            question: "What's the fundamental building block of React apps?",
            options: ["Components", "Blocks", "Elements", "Effects"],
            correctOption: 0,
            points: 10,
        },
        {
            question:
                "Which hook is used to manage state in a functional component?",
            options: ["useEffect", "useState", "useReducer", "useContext"],
            correctOption: 1,
            points: 10,
        },
        {
            question: "How does data flow naturally in React apps?",
            options: [
                "From parents to children",
                "From children to parents",
                "Both ways",
                "The developers decides",
            ],
            correctOption: 0,
            points: 10,
        },
        {
            question: "How do you pass data from parent to child components?",
            options: ["State", "Props", "PropTypes", "Parameters"],
            correctOption: 1,
            points: 10,
        },
        {
            question: "Which method is used to render a React app to the DOM?",
            options: [
                "React.render",
                "ReactDOM.render",
                "renderDOM",
                "document.render",
            ],
            correctOption: 1,
            points: 30,
        },
        {
            question: "How can you conditionally render components in React?",
            options: [
                "If statements inside JSX",
                "CSS media queries",
                "Node.js functions",
                "Database triggers",
            ],
            correctOption: 0,
            points: 20,
        },
        {
            question:
                "Which of the following is correct about keys in React lists?",
            options: [
                "Keys help React identify which items changed",
                "Keys are used to style components",
                "Keys replace state",
                "Keys store props",
            ],
            correctOption: 0,
            points: 20,
        },
        {
            question: "Which hook runs after every render by default?",
            options: ["useMemo", "useState", "useEffect", "useCallback"],
            correctOption: 2,
            points: 30,
        },
        {
            question: "What is the difference between state and props?",
            options: [
                "Props are mutable, state is immutable",
                "State is mutable, props are immutable",
                "Both are immutable",
                "Both are mutable",
            ],
            correctOption: 1,
            points: 30,
        },
        {
            question: "What does lifting state up mean in React?",
            options: [
                "Moving state to a child component",
                "Moving state to a parent component",
                "Deleting the state",
                "Using Redux instead",
            ],
            correctOption: 1,
            points: 10,
        },
        {
            question: "How do you prevent a default form submission in React?",
            options: [
                "e.preventDefault",
                "e.stopPropagation",
                "return false",
                "e.preventSubmit",
            ],
            correctOption: 0,
            points: 30,
        },
        {
            question:
                "Which React hook is used to optimize expensive calculations?",
            options: ["useState", "useEffect", "useMemo", "useCallback"],
            correctOption: 2,
            points: 30,
        },
        {
            question:
                "What is the purpose of useEffect hook with an empty dependency array?",
            options: [
                "Runs on every render",
                "Runs only once after initial render",
                "Never runs",
                "Runs before render",
            ],
            correctOption: 1,
            points: 20,
        },
    ],
};

export default function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    res.status(200).json(quiz);

    setTimeout(() => {
        res.status(200).json(quiz);
    }, 1000);
}
