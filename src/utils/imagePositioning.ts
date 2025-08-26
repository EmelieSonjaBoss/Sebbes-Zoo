/**
 * Image Positioning Utility
 * 
 * This utility provides custom positioning for animal images within circular crops.
 * It helps ensure that animal faces are properly visible when images are displayed
 * in circular containers throughout the application.
 * 
 * Features:
 * - Custom object-position values for specific animals
 * - Fallback to default positioning for animals not in the custom list
 * - Helper function to add new positioning rules
 * - Type-safe positioning configuration
 * 
 * Usage:
 * - Import getAnimalImageStyle and pass animal ID
 * - Returns CSS properties for proper image positioning
 * - Can be extended with addAnimalPositioning helper
 */

/**
 * Gets custom image positioning styles for a specific animal
 * @param animalId - The ID of the animal to get positioning for
 * @returns CSS properties object with custom positioning or empty object for defaults
 */
export const getAnimalImageStyle = (animalId: number): React.CSSProperties => {
  const positioning = animalImagePositions[animalId];
  
  if (positioning) {
    return {
      objectPosition: positioning.objectPosition,
    };
  }
  
  // Default positioning for animals not in the custom list
  return {};
};

/**
 * Map of animal IDs to custom positioning rules
 * Each entry specifies how an animal's image should be positioned within its circular crop
 * 
 * Positioning values:
 * - First value: Horizontal position (left to right)
 * - Second value: Vertical position (top to bottom)
 * - "center" = default positioning
 * - Percentage values = offset from default
 */
const animalImagePositions: Record<number, { objectPosition: string }> = {
  // Animal ID 2: face needs to go right
  2: { objectPosition: "10% center" },
  
  // Animal ID 7 (Stickan): face needs to go right
  7: { objectPosition: "10% center" },
  
  // Animal ID 8: face needs to go left
  8: { objectPosition: "80%" },
  
  // Animal ID 9: face needs to go right AND down
  9: { objectPosition: "90% 0%" },
  
  // Animal ID 10: face needs to go left
  10: { objectPosition: "80%" },
  
  // Animal ID 13: face needs to go left
  13: { objectPosition: "80%" },
};

/**
 * Helper function to add custom positioning for an animal
 * This function allows dynamic addition of positioning rules
 * @param animalId - The ID of the animal to add positioning for
 * @param objectPosition - The CSS object-position value to use
 */
export const addAnimalPositioning = (animalId: number, objectPosition: string) => {
  animalImagePositions[animalId] = { objectPosition };
}; 