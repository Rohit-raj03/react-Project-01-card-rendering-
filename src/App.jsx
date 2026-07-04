import React, { useState } from "react";
import "./index.css";
import MovieCard from "./components/MovieCard";

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Oppenheimer",
      year: 2023,
      genre: "Biography / Drama",
      rating: 8.3,
      duration: "3h 00m",
      boxOffice: "$975M",
      tagline: "The world forever changes.",
      banner:
        "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    },
    {
      id: 2,
      title: "Dune: Part Two",
      year: 2024,
      genre: "Sci-Fi",
      rating: 8.5,
      duration: "2h 46m",
      boxOffice: "$711M",
      tagline: "Long live the fighters.",
      banner:
        "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    },
    {
      id: 3,
      title: "The Batman",
      year: 2022,
      genre: "Action",
      rating: 7.8,
      duration: "2h 56m",
      boxOffice: "$772M",
      tagline: "Unmask the truth.",
      banner:
        "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    },
    {
      id: 4,
      title: "Top Gun: Maverick",
      year: 2022,
      genre: "Action",
      rating: 8.3,
      duration: "2h 11m",
      boxOffice: "$1.49B",
      tagline: "Feel the need.",
      banner:
        "https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
    },
    {
      id: 5,
      title: "Avatar: The Way of Water",
      year: 2022,
      genre: "Fantasy",
      rating: 7.6,
      duration: "3h 12m",
      boxOffice: "$2.32B",
      tagline: "Return to Pandora.",
      banner:
        "https://image.tmdb.org/t/p/original/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    },
    {
      id: 6,
      title: "Spider-Man: No Way Home",
      year: 2021,
      genre: "Superhero",
      rating: 8.2,
      duration: "2h 28m",
      boxOffice: "$1.92B",
      tagline: "The Multiverse unleashed.",
      banner:
        "https://image.tmdb.org/t/p/original/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg",
    },
    {
      id: 7,
      title: "No Time To Die",
      year: 2021,
      genre: "Action",
      rating: 7.3,
      duration: "2h 43m",
      boxOffice: "$774M",
      tagline: "The mission ends.",
      banner:
        "https://image.tmdb.org/t/p/original/iUgygt3fscRoKWCV1d0C7FbM9TP.jpg",
    },
    {
      id: 8,
      title: "The Suicide Squad",
      year: 2021,
      genre: "Action",
      rating: 7.2,
      duration: "2h 12m",
      boxOffice: "$168M",
      tagline: "They're dying to save the world.",
      banner:
        "https://image.tmdb.org/t/p/original/jlGmlFOcfo8n5tURmhC7YVd4Iyy.jpg",
    },
    {
      id: 9,
      title: "Tenet",
      year: 2020,
      genre: "Sci-Fi",
      rating: 7.3,
      duration: "2h 30m",
      boxOffice: "$365M",
      tagline: "Time runs out.",
      banner:
        "https://image.tmdb.org/t/p/original/wzJRB4MKi3yK138bJyuL9nx47y6.jpg",
    },
    {
      id: 10,
      title: "Soul",
      year: 2020,
      genre: "Animation",
      rating: 8.0,
      duration: "1h 40m",
      boxOffice: "$121M",
      tagline: "Find your spark.",
      banner:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo9pSvP5B0Z8kMajwybH02vGcpVTIdXQ_xogZ42jdbjz7gUQSYuY1y-Ytf&s=10",
    },
    {
      id: 11,
      title: "Godzilla x Kong",
      year: 2024,
      genre: "Monster",
      rating: 6.6,
      duration: "1h 55m",
      boxOffice: "$571M",
      tagline: "Rise together.",
      banner:
        "https://image.tmdb.org/t/p/original/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg",
    },
    {
      id: 12,
      title: "Inside Out 2",
      year: 2024,
      genre: "Animation",
      rating: 7.8,
      duration: "1h 36m",
      boxOffice: "$1.69B",
      tagline: "New emotions arrive.",
      banner:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMlrVMXp1kvIAzusHrxdA_K2y5pmXplJW6ysOZAdmy-Q&s=10",
    },
    {
      id: 13,
      title: "Deadpool & Wolverine",
      year: 2024,
      genre: "Superhero",
      rating: 7.7,
      duration: "2h 08m",
      boxOffice: "$1.33B",
      tagline: "Everyone deserves a happy ending.",
      banner:
        "https://image.tmdb.org/t/p/original/3m0j3hCS8kMAaP9El6Vy5Lqnyft.jpg",
    },
    {
      id: 14,
      title: "Mission: Impossible – Dead Reckoning",
      year: 2023,
      genre: "Action",
      rating: 7.7,
      duration: "2h 43m",
      boxOffice: "$567M",
      tagline: "Trust no one.",
      banner:
        "https://image.tmdb.org/t/p/original/628Dep6AxEtDxjZoGP78TsOxYbK.jpg",
    },
    {
      id: 15,
      title: "John Wick: Chapter 4",
      year: 2023,
      genre: "Action",
      rating: 7.7,
      duration: "2h 49m",
      boxOffice: "$440M",
      tagline: "No way back.",
      banner:
        "https://image.tmdb.org/t/p/original/h8gHn0OzBoaefsYseUByqsmEDMY.jpg",
    },
    {
      id: 16,
      title: "Everything Everywhere All at Once",
      year: 2022,
      genre: "Sci-Fi",
      rating: 7.8,
      duration: "2h 19m",
      boxOffice: "$143M",
      tagline: "The universe is so much bigger.",
      banner:
        "https://image.tmdb.org/t/p/original/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg",
    },
    {
      id: 17,
      title: "The Super Mario Bros. Movie",
      year: 2023,
      genre: "Animation",
      rating: 7.0,
      duration: "1h 32m",
      boxOffice: "$1.36B",
      tagline: "Let's-a go!",
      banner:
        "https://image.tmdb.org/t/p/original/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg",
    },
    {
      id: 18,
      title: "Black Panther: Wakanda Forever",
      year: 2022,
      genre: "Superhero",
      rating: 6.7,
      duration: "2h 41m",
      boxOffice: "$859M",
      tagline: "Forever.",
      banner:
        "https://image.tmdb.org/t/p/original/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg",
    },
    {
      id: 19,
      title: "The Creator",
      year: 2023,
      genre: "Sci-Fi",
      rating: 6.7,
      duration: "2h 13m",
      boxOffice: "$104M",
      tagline: "This is our future.",
      banner:
        "https://image.tmdb.org/t/p/original/vBZ0qvaRxqEhZwl6LWmruJqWE8Z.jpg",
    },
    {
      id: 20,
      title: "F1",
      year: 2025,
      genre: "Sports / Drama",
      rating: 8.0,
      duration: "2h 35m",
      boxOffice: "$500M+",
      tagline: "Racing beyond limits.",
      banner:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBQklexaoSVnk9BjSIcQgcXePzwQMMI9SDUaiqQh5WoPyuoenRKrWlJ9I&s=10",
    },
  ]);
  const deleteMovie = (id) => {
    let movie = movies.filter((movie) => movie.id !== id);
    setMovies(movie);
  };
  return (
    <div className="min-h-screen bg-[#0f1117]   text-white py-10 p-4">
      <h1 className="text-4xl font-bold text-white text-center mb-10">
        🎬 MovieVerse
      </h1>

      <div
        className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-8
          "
      >
        {movies.map((elem) => {
          return (
            <MovieCard movie={elem} key={elem.id} deleteMovie={deleteMovie} />
          );
        })}
      </div>
    </div>
  );
};

export default App;
