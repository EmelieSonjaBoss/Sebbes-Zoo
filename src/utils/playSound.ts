// src/utils/playSound.ts
export const playSound = (url: string, volume: number = 0.5) => {
  try {
    const audio = new Audio(url);
    audio.volume = volume;
    audio.play().catch(error => {
      console.warn('Sound could not be played:', error);
    });
  } catch (error) {
    console.warn('Error creating audio:', error);
  }
};
  