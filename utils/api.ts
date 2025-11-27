import data from '@/assets/data.json';
import { QuestionItem } from '@/types/main';

// Simple in-memory cache
let cachedData: QuestionItem[] | null = null;

export const getData = async (): Promise<QuestionItem[]> => {
  if (cachedData) {
    return Promise.resolve(cachedData);
  }

  try {
    const result: QuestionItem[] = await new Promise((resolve) => {
      setTimeout(() => {
        resolve(data as QuestionItem[]);
      }, 500);
    });

    cachedData = result;
    return result;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw new Error('Failed to fetch quest data');
  }
};
