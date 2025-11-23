// Define a type for test names
export type TestName = string;

/**
 * Converts a string of test names (e.g., "[AST, CREA, H. pyloriAb, T3, FaStep]")
 * into an array of test names.
 * @param testString - The input string containing test names
 * @returns An array of test names
 */
export const convertStringToArray = (testString: string): TestName[] => {
  // Check if the input is valid
  if (!testString || typeof testString !== 'string') {
    return [];
  }

  // Remove brackets, split by comma, and trim whitespace
  const cleanedArray = testString
    .replace(/\[|\]/g, '') // Remove [ and ]
    .split(',') // Split by comma
    .map((item) => item.trim()) // Remove extra whitespace
    .filter((item) => item.length > 0); // Remove empty entries

  return cleanedArray;
};
