import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

// Type definition for an animal object
type Animal = {
  id: number;
  name: string;
  imageUrl: string;
  shortDescription: string;
};

export default function AnimalsList() {
  // State for storing animals fetched from API
  const [animals, setAnimals] = useState<Animal[]>([]);
  // State for loading indicator
  const [loading, setLoading] = useState(true);

  // Fetch animals from API when component mounts
  useEffect(() => {
    axios.get("https://animals.azurewebsites.net/api/animals")
      .then(res => {
        setAnimals(res.data); // Save animals to state
        setLoading(false);    // Turn off loading indicator
      })
      .catch(() => setLoading(false)); // Handle error by turning off loading
  }, []);

  // Show loading message while fetching data
  if (loading) return <div>Laddar djur...</div>;

  // Render list of animals
  return (
    <div>
      <h2>Djuren</h2>
      <Link to="/" className="back-btn">Tillbaka till startsidan</Link>
      <ul>
        {animals.map(animal => (
          <li key={animal.id}>
            <Link to={`/animals/${animal.id}`}>
              <img
                src={animal.imageUrl}
                alt={animal.name}
                width={100}
                onError={e => {
                  (e.currentTarget as HTMLImageElement).src = "/fallback-animal.png";
                }}
              />
              <div>{animal.name}</div>
              <div>{animal.shortDescription}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}