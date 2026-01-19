import { useEffect, useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import axios from "axios";
import "./Cards.css";

function SingleCard(Props) {

console.log(Props.data.year,"<=========")

  const [show, setShow] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, SetMovies] = useState([]);
  
  const FetchMovies = () => {
    axios.get("https://www.omdbapi.com/?apikey=4e9e8ed7&s=series").then((result) => {
      console.log(result.data.Search, "<=====")
      SetMovies(result.data.Search || []);
    })
  }

  useEffect(() => {
    FetchMovies();
  }, [])

  
  const FetchMoviesById = (id) => {
   
    axios.get(`https://www.omdbapi.com/?apikey=4e9e8ed7&i=${id}`).then((result) => {
      console.log(result.data, "<====0=id by movie")
      setSelectedMovie(result.data);
      setShow(true);
      
    })
  }


  return (
    <>
   <h1>hello {Props.data.year}</h1>
      <div className="home-container">
        {movies.length > 0 ? (
          movies.map((movie, index) => {
            return (
              <Card key={index} className="single-card" onClick={() => FetchMoviesById(movie.imdbID)}>
                <Card.Img
                  variant="top"
                  src={movie.Poster}
                  className="card-image"
                />
                <Card.Body>
                  <Card.Title>
                    {movie.Title}
                  </Card.Title>
                </Card.Body>
              </Card>
            )
          })
        ) : (<p> no movies found</p>)}
      </div>
      {selectedMovie && (
        <Modal
          show={show}
          onHide={() => setShow(false)}
          centered
        >

          <Modal.Header closeButton>
            <Modal.Title>{selectedMovie.Title}</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <p><b>Year:</b> {selectedMovie.Year}</p>
            <p><b>Type:</b> {selectedMovie.Type}</p>
            <p><b>Genre:</b> {selectedMovie.Genre}</p>
            <p><b>Director:</b> {selectedMovie.Director}</p>
            <p><b>Actors:</b> {selectedMovie.Actors}</p>
            <p><b>Plot:</b> {selectedMovie.Plot}</p>
          </Modal.Body>


          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShow(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}

    </>
  );
}
export default SingleCard;
