const mongoose = require("mongoose");
require("dotenv").config();

const MoviesSchema = new mongoose.Schema({
  name: String,
  video: String,
  desc: String,
  cast: String,
  genre: String,
  cover: String,
  poster: String,
  rating: String,
  year: String,
  type: {
    type: String,
    enum: ["movie", "tv"],
    default: "movie",
  },
});

const MovieModel = mongoose.model("movies", MoviesSchema);

const DUMMY_MOVIES = [
  {
    name: "Aadu",
    genre: "Comedy, Action",
    type: "movie",
    poster: "http://localhost:3000/assets/aadu.jpg",
    cover: "http://localhost:3000/assets/aadu.jpg",
    rating: "7.5/10",
    year: "2015",
    cast: "Jayasurya, Vinayakan, Sunny Wayne, Saiju Kurup",
    desc: "Shaji Pappan and his eccentric tug-of-war team stumble into chaos after winning a goat as a tournament prize.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Churuli",
    genre: "Sci-Fi, Mystery, Thriller",
    type: "movie",
    poster: "http://localhost:3000/assets/Churuli.jpeg",
    cover: "http://localhost:3000/assets/Churuli.jpeg",
    rating: "7.8/10",
    year: "2021",
    cast: "Chemban Vinod Jose, Vinay Forrt, Joju George",
    desc: "Two undercover officers enter a secluded forest village where time, language, and reality begin to bend.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Jailer",
    genre: "Action, Thriller",
    type: "movie",
    poster: "http://localhost:3000/assets/jailer.avif",
    cover: "http://localhost:3000/assets/jailer.avif",
    rating: "8.2/10",
    year: "2023",
    cast: "Rajinikanth, Vinayakan, Mohanlal, Shivarajkumar",
    desc: "A retired jailer sets out on a relentless mission when his family is threatened by an idol-smuggling syndicate.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Pulimurugan",
    genre: "Action, Adventure",
    type: "movie",
    poster: "http://localhost:3000/assets/pulimurugan.jpeg",
    cover: "http://localhost:3000/assets/pulimurugan.jpeg",
    rating: "7.5/10",
    year: "2016",
    cast: "Mohanlal, Kamalinee Mukherjee, Jagapathi Babu",
    desc: "A fearless hunter protects his forest village from man-eating tigers and ruthless traffickers.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Pani",
    genre: "Crime, Action, Drama",
    type: "movie",
    poster: "http://localhost:3000/assets/pani.avif",
    cover: "http://localhost:3000/assets/pani.avif",
    rating: "7.9/10",
    year: "2024",
    cast: "Joju George, Abhinaya, Sagar Surya",
    desc: "A Thrissur underworld patriarch faces an unpredictable threat from two ruthless newcomers.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "The Old Guard",
    genre: "Action, Fantasy",
    type: "movie",
    poster: "http://localhost:3000/assets/old%20guard.jpg",
    cover: "http://localhost:3000/assets/old%20guard.jpg",
    rating: "7.4/10",
    year: "2020",
    cast: "Charlize Theron, KiKi Layne, Chiwetel Ejiofor",
    desc: "A covert team of immortal mercenaries must fight to keep their secret safe when a new member emerges.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Antony",
    genre: "Action, Drama",
    type: "movie",
    poster: "http://localhost:3000/assets/pepe.webp",
    cover: "http://localhost:3000/assets/pepe.webp",
    rating: "8.1/10",
    year: "2023",
    cast: "Antony Varghese Pepe, Raj B Shetty, Joju George",
    desc: "An intense action drama following unlikely bonds and turf rivalries in a coastal town.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "The Legacy Series",
    genre: "Crime, Thriller, TV Series",
    type: "tv",
    poster: "http://localhost:3000/assets/legacy.jpg",
    cover: "http://localhost:3000/assets/legacy.jpg",
    rating: "8.7/10",
    year: "2024",
    cast: "Tovino Thomas, Kalyani Priyadarshan, Vineeth Sreenivasan",
    desc: "A gripping multi-season crime thriller unraveling generations of family secrets and power struggles.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Kondal Chronicles",
    genre: "Action, Drama, Web Series",
    type: "tv",
    poster: "http://localhost:3000/assets/kondal.jpg",
    cover: "http://localhost:3000/assets/kondal.jpg",
    rating: "8.1/10",
    year: "2024",
    cast: "Antony Varghese, Raj B Shetty, Shabeer Kallarakkal",
    desc: "Set aboard a deep-sea fishing vessel, tensions erupt among a crew hiding dark pasts.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Avarachan Files",
    genre: "Comedy, Mystery, TV Show",
    type: "tv",
    poster: "http://localhost:3000/assets/avarachan.jpg",
    cover: "http://localhost:3000/assets/avarachan%20title.jpg",
    rating: "7.9/10",
    year: "2023",
    cast: "Soubin Shahir, Basil Joseph, Chemban Vinod",
    desc: "An episodic small-town investigation series packed with wit and unexpected twists.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Mohini: Season 1",
    genre: "Horror, Drama, TV Series",
    type: "tv",
    poster: "http://localhost:3000/assets/mohini.jpg",
    cover: "http://localhost:3000/assets/mohini.jpg",
    rating: "7.6/10",
    year: "2022",
    cast: "Trisha Krishnan, Yogi Babu, Suresh",
    desc: "Supernatural occurrences haunt an ancestral estate across eight suspenseful episodes.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Love & Chaos",
    genre: "Romance, Drama, Web Series",
    type: "tv",
    poster: "http://localhost:3000/assets/love.jpg",
    cover: "http://localhost:3000/assets/love.jpg",
    rating: "8.0/10",
    year: "2023",
    cast: "Shine Tom Chacko, Rajisha Vijayan",
    desc: "Modern relationships tested across a single turbulent weekend in this anthology series.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
  {
    name: "Porotta Diaries",
    genre: "Comedy, Slice of Life, TV Show",
    type: "tv",
    poster: "http://localhost:3000/assets/porotta.jpg",
    cover: "http://localhost:3000/assets/porotta.jpg",
    rating: "8.3/10",
    year: "2024",
    cast: "Dhyan Sreenivasan, Aju Varghese, Neeraj Madhav",
    desc: "A light-hearted comedy series centered around a bustling late-night tea shop.",
    video: "https://youtu.be/P3Lq_iFeYF0",
  },
];

async function seedMovies() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const existingDocs = await MovieModel.find({}, { name: 1 });
    const existingNames = new Set(
      existingDocs.map((doc) => (doc.name || "").trim().toLowerCase())
    );

    const toInsert = DUMMY_MOVIES.filter(
      (movie) => !existingNames.has(movie.name.trim().toLowerCase())
    );

    if (toInsert.length === 0) {
      console.log("All dummy movies already exist in MongoDB.");
    } else {
      await MovieModel.insertMany(toInsert);
      console.log(`Inserted ${toInsert.length} dummy movies/series into MongoDB.`);
    }

    const totalCount = await MovieModel.countDocuments();
    console.log(`Total documents in 'movies' collection: ${totalCount}`);
  } catch (error) {
    console.error("Failed to seed MongoDB:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedMovies();
