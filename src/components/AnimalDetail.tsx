import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

type Animal = {
  id: number;
  name: string;
  imageUrl: string;
  shortDescription: string;
  longDescription: string;
};

export default function AnimalDetail() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<Animal | null>(null);

  useEffect(() => {
    axios.get(`https://animals.azurewebsites.net/api/animals/${id}`)
      .then(res => setAnimal(res.data));
  }, [id]);

  if (!animal) return <div>Laddar djur...</div>;

  return (
    <div>
      <Link to="/animals">Tillbaka till djurlistan</Link>
      <h2>{animal.name}</h2>
      <img
        src={animal.imageUrl}
        alt={animal.name}
        width={200}
        onError={e => {
          (e.currentTarget as HTMLImageElement).src = "/fallback-animal.png";
        }}
      />
      <div>{animal.longDescription}</div>
    </div>
  );
}