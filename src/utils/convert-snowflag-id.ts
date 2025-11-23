// export default function ConvertSnowflakeIds<T extends Record<string, any>>(obj: T): T {
//     if (obj && typeof obj === "object") {
//         Object.entries(obj).forEach(([key, value]) => {
//             if (key === "id" && typeof value === "number" && value > Number.MAX_SAFE_INTEGER) {
//                 (obj as Record<string, any>)[key] = BigInt(value).toString(); // Convert ID to string
//             } else if (typeof value === "object" && value !== null) {
//                 (obj as Record<string, any>)[key] = ConvertSnowflakeIds(value); // Recursively process nested objects
//             }
//         });
//     }
//     return obj;
// }

export default function ConvertSnowflakeIds<T extends unknown>(data: T): T {
  if (Array.isArray(data)) {
    return data.map((item) => ConvertSnowflakeIds(item)) as T;
  }

  if (data && typeof data === 'object') {
    const cloned = { ...data } as Record<string, unknown>;

    Object.keys(cloned).forEach((key) => {
      const value = cloned[key];

      if (key === 'id' && typeof value === 'number' && value > Number.MAX_SAFE_INTEGER) {
        cloned[key] = BigInt(value).toString(); // ✅ Avoid precision loss
      } else if (typeof value === 'object' && value !== null) {
        cloned[key] = ConvertSnowflakeIds(value);
      }
    });

    return cloned as T;
  }

  return data;
}
