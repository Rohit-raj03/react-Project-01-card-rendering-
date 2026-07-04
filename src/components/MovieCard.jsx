import React from "react";

const MovieCard = ({ movie, deleteMovie }) => {
  return (
    // MovesCard
    <div className="w-full h-fit bg-[#161B23] flex flex-col p-2 rounded-lg ">
      {/* Banner Image(Top)  */}
      <div className="w-full h-40 object-cover rounded-t-2xl overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          src={movie.banner}
          alt={movie.title}
        />
      </div>
      {/* Movie Info Section */}
      <div className="w-full flex flex-col p-4 gap-2">
        {/* top- */}
        <div className="w-full flex flex-row items-center">
          <h1 className="">
            ⭐ <span className="font-semibold">{movie.rating}</span>
          </h1>
          <span className="border-r-2 mx-4 border-[#373737] h-4"></span>
          <h1 className=" text-[#7B7DF1] ">
            📅 <span>{movie.year}</span>
          </h1>
          <span className="border-r-2 mx-4 border-[#373737] h-4"></span>
          <h1 className="bg-[#242937] px-3 py-1 text-[#7B7DF1] rounded-2xl ">
            {movie.genre.slice(0, 7)}
          </h1>
        </div>
        {/* Movie Title */}
        <h1 className="text-2xl font-medium uppercase line-clamp-1">
          {movie.title}
        </h1>

        {/* Description */}
        <p className="text-[#a1a1aa] text-sm line-clamp-2">"{movie.tagline}"</p>

        {/* bottom info */}
        <span className="border-b-2 h-0.5 my-3 border-[#373737] w-full"></span>
        <h3 className="text-[#a1a1aa]">🍿 Box office : {movie.boxOffice}</h3>
        <h3 className="text-[#a1a1aa]">⌛ Duration : "{movie.duration}"</h3>
        <span className="border-b-2 h-0.5 my-1 border-[#373737] w-full"></span>

        {/* Action button */}
        <div className="flex  justify-between ">
          <button className="border-2 border-pink-500 py-2 px-8 rounded-2xl  text-pink-500 transition-all duration-300 hover:bg-pink-500 hover:text-white">
            <span>💗</span> Favotite
          </button>
          <button
            onClick={() => {
              deleteMovie(movie.id);
            }}
            className="border-2 border-red-500  text-red-500 py-2 px-8 rounded-2xl hover:bg-red-500 hover:text-white"
          >
            <span>🗑️</span> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
