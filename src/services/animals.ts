import axios from "axios";

export type AnimalListItem = {
  id: number;
  name: string;
  imageUrl: string;
  shortDescription: string;
};

export type AnimalDetail = {
  id: number;
  name: string;
  imageUrl: string;
  longDescription: string;
};

const API_BASE = import.meta.env.VITE_API_BASE ?? "https://animals.azurewebsites.net/api";

const client = axios.create({
  baseURL: API_BASE
});

export async function fetchAnimals(): Promise<AnimalListItem[]> {
  const res = await client.get(`/animals`);
  return res.data;
}

export async function fetchAnimalById(id: string | number): Promise<AnimalDetail> {
  const res = await client.get(`/animals/${id}`);
  return res.data;
} 