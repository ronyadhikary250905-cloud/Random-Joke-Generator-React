
import { useState, useEffect, useCallback } from "react";
import "./Joke.css";

function Joke() {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchJoke = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,racist,sexist,explicit"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch joke");
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.message || "API error");
            }

            setJoke(data);

        } catch (err) {
            setError("Oops! Unable to fetch a joke. Please try again.");
            console.error(err);

        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch joke when component loads
    useEffect(() => {
        fetchJoke();
    }, [fetchJoke]);

    return (
        <div className="joke-container">

            <div className="joke-card">

                <h1>😂 Random Joke Generator</h1>

                <p className="subtitle">
                    Need a laugh? Get a random joke!
                </p>

                <div className="joke-content">

                    {loading ? (
                        <h3>Loading a funny joke... 😂</h3>
                    ) : error ? (
                        <p className="error">{error}</p>
                    ) : joke ? (
                        <>
                            <span className="category">
                                {joke.category}
                            </span>

                            {joke.type === "single" ? (
                                <p className="joke-text">
                                    {joke.joke}
                                </p>
                            ) : (
                                <>
                                    <p className="joke-text">
                                        {joke.setup}
                                    </p>

                                    <p className="delivery">
                                        {joke.delivery}
                                    </p>
                                </>
                            )}
                        </>
                    ) : null}

                </div>

                <button
                    className="joke-btn"
                    onClick={fetchJoke}
                    disabled={loading}
                >
                    {loading ? "Please wait..." : "Get Another Joke 😂"}
                </button>

            </div>

        </div>
    );
}

export default Joke;
