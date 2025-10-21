import React, { useState } from 'react';

function MovieSelector() {
    const movieDatabase = {
        action: ['John Wick', '2010', 'Taken'],
        comedy: ['Happy Gilmore', 'Bad Boys', 'Ride Along'],
        drama: ['Training Day', 'Lou', 'The Outsider']
    };

    const [selectedGenre, setSelectedGenre] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [movies, setMovies] = useState([]);

    function fetchMsg() {
        // Reset error and movies
        setError('');
        setMovies([]);

        if (!selectedGenre) {
            setError('Please select a genre.');
            return;
        }

        setIsLoading(true);

        // Simulate a fetch delay
        setTimeout(() => {
            const selectedMovies = movieDatabase[selectedGenre];

            if (selectedMovies) {
                setMovies(selectedMovies);
            } else {
                setError('No movies found.');
            }

            setIsLoading(false);
        }, 1000);
    }

    return (
        <div>
            <label>Choose a Genre: </label>
            <select value={selectedGenre} onChange={(event) => setSelectedGenre(event.target.value)}>
                <option value=''>Choose Genre...</option>
                <option value='action'>Action</option>
                <option value='comedy'>Comedy</option>
                <option value='drama'>Drama</option>
            </select>

            <button onClick={fetchMsg}>Fetch Movies</button>

            {isLoading && <p>Loading....</p>}

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {!isLoading && movies.length > 0 && (
                <ul>
                    {movies.map((movie, index) => (
                        <li key={index}>{movie}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default MovieSelector;

// 2. Requirements
// ● Use state to manage:
// ○ selectedGenre (string): Tracks the currently selected genre.
// ○ isLoading (boolean): Indicates if the app is "loading" movie data.
// ○ error (string): Stores error messages, if any.
// ○ movies (array): Holds the list of movies for the selected genre.
// 3. Functionality
// ● Dropdown menu to select a genre (e.g., Action, Comedy, Drama).
// ● Button to "Fetch Movies" for the selected genre.
// ● Display a list of movies after "fetching."
// ● Show a loading spinner while fetching data.
// ● Display an error message if no genre is selected.
