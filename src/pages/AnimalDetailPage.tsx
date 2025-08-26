import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchAnimalById, type AnimalDetail } from "../services/animals";

export default function AnimalDetailPage() {
  const { id } = useParams();
  const [animal, setAnimal] = useState<AnimalDetail | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchAnimalById(id).then(setAnimal);
  }, [id]);

  if (!animal) return <div className="min-h-[40vh] flex items-center justify-center text-2xl">Laddar djur...</div>;

  return (
    <div className="flex flex-col items-center">
      <Link
        to="/animals"
        className="mb-6 px-4 py-2 rounded-lg bg-white/70 border border-zoo-turquoise/40 text-zoo-accent hover:bg-white transition"
      >
        ← Tillbaka till djurlistan
      </Link>
      <div className="rounded-2xl bg-white/70 backdrop-blur border border-zoo-turquoise/40 shadow-md p-8 flex flex-col items-center w-full max-w-2xl">
        <img
          src={animal.imageUrl}
          alt={animal.name}
          width={200}
          height={200}
          className="rounded-full border-4 border-zoo-turquoise/60 mb-6 object-cover aspect-square bg-white"
          onError={e => {
            (e.currentTarget as HTMLImageElement).src = "/fallback-image.jpg";
          }}
        />
        <h2 className="text-4xl font-bold text-zoo-accent mb-4">{animal.name}</h2>
        <p className="text-lg text-zoo-accent/90 text-center">{animal.longDescription}</p>
      </div>
    </div>
  );
} 