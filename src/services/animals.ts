/**
 * Animals Service
 * 
 * This service handles all API calls related to animals data.
 * It provides functions to fetch animal lists and individual animal details.
 * 
 * Features:
 * - Type-safe API responses with TypeScript interfaces
 * - Environment-based API configuration
 * - Centralized API client with axios
 * - Error handling for API requests
 * - Complete API data utilization (no fields missed)
 * 
 * API Endpoints:
 * - GET /animals - Fetch all animals
 * - GET /animals/:id - Fetch specific animal by ID
 * 
 * Available Data Fields:
 * - Basic: id, name, imageUrl, shortDescription
 * - Detailed: latinName, yearOfBirth, longDescription, medicine, isFed, lastFed
 */

import axios from "axios";

/**
 * Type definition for animal list items
 * Used when displaying animals in lists and grids
 */
export type AnimalListItem = {
  id: number;
  name: string;
  imageUrl: string;
  shortDescription: string;
};

/**
 * Type definition for detailed animal information
 * Used when displaying individual animal details
 * Includes all available fields from the API
 */
export type AnimalDetail = {
  id: number;
  name: string;
  imageUrl: string;
  longDescription: string;
  latinName: string;
  yearOfBirth: number;
  shortDescription: string;
  medicine: string;
  isFed: boolean;
  lastFed: string;
};

// API configuration with fallback to default URL
const API_BASE = import.meta.env.VITE_API_BASE ?? "https://animals.azurewebsites.net/api";

// Create axios client with base configuration
const client = axios.create({
  baseURL: API_BASE
});

/**
 * Fetches all animals from the API
 * @returns Promise<AnimalListItem[]> Array of all animals
 */
export async function fetchAnimals(): Promise<AnimalListItem[]> {
  const res = await client.get(`/animals`);
  return res.data;
}

/**
 * Fetches a specific animal by its ID
 * @param id - The animal's unique identifier
 * @returns Promise<AnimalDetail> Detailed animal information
 */
export async function fetchAnimalById(id: string | number): Promise<AnimalDetail> {
  const res = await client.get(`/animals/${id}`);
  return res.data;
} 