function App() {

    const issues = [
        { id: 1, title: "Login Problem", description: "Unable to login", status: "Open" },
        { id: 2, title: "Payment Error", description: "Payment failed", status: "Closed" },
        { id: 3, title: "Page Loading", description: "Slow loading", status: "Open" }
    ];

    return (
        <div>
            <h1>Issue Tracker</h1>

            {issues.map((issue) => (
                <div key={issue.id}>
                    <h2>Title: {issue.title}</h2>
                    <p> Description: {issue.description}</p>
                    <p>Status: {issue.status}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);