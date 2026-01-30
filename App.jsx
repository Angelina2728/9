import { useEffect, useState } from "react";
import BreedSelect from "./components/BreedSelect";
import CatGallery from "./components/CatGallery";
import "./App.css";

function App() {
  const [breeds, setBreeds] = useState([]);
  const [selectedBreed, setSelectedBreed] = useState("");
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBreeds = async () => {
      try {
        const res = await fetch("https://api.thecatapi.com/v1/breeds");
        const data = await res.json();
        setBreeds(data);
      } catch {
        setError("Ошибка загрузки пород");
      }
    };
    fetchBreeds();
  }, []);

  const fetchCats = async (append = false) => {
    if (!selectedBreed) return;

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `https://api.thecatapi.com/v1/images/search?limit=8&breed_ids=${selectedBreed}`
      );

      const data = await res.json();

      append
        ? setCats(prev => [...prev, ...data])
        : setCats(data);

    } catch {
      setError("Ошибка загрузки котиков");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedBreed) {
      setCats([]);
      fetchCats(false);
    }
  }, [selectedBreed]);

  return (
    <div className="app">
      <h1 className="title">🐱 Галерея котиков</h1>

      <BreedSelect
        breeds={breeds}
        selectedBreed={selectedBreed}
        onChange={setSelectedBreed}
      />

      {loading && <p className="message">Загрузка...</p>}
      {error && <p className="message error">{error}</p>}

      <CatGallery cats={cats} />

      {selectedBreed && !loading && (
        <button className="button" onClick={() => fetchCats(true)}>
          Загрузить ещё
        </button>
      )}
    </div>
  );
}

export default App;


