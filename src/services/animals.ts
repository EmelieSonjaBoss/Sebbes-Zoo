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

const API_BASE = "https://animals.azurewebsites.net/api";

export async function fetchAnimals(): Promise<AnimalListItem[]> {
  const res = await axios.get(`${API_BASE}/animals`);
  return res.data;
}

export async function fetchAnimalById(id: string | number): Promise<AnimalDetail> {
  const res = await axios.get(`${API_BASE}/animals/${id}`);
  return res.data;
} 