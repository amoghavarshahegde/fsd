
function Counter() {

    // Initialize count to 0
    const [count, setCount] = React.useState(0);

    // Fetch initial data
    React.useEffect(() => {
        console.log("Fetching data...");
        setCount(5);
    }, []);

    return (
        <div>
            <h1>Counter App</h1>

            <h2>Countss: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrement
            </button>

            <button onClick={() => setCount(count * 2)}>
                Double
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Counter/>);