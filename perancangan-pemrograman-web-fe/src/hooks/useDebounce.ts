import { useEffect, useState } from 'react';

// Mengembalikan value terbaru setelah user berhenti mengetik selama `delay` milidetik.
export function useDebounce(value: string, delay: number): string {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);

    // Jika value berubah lagi sebelum waktunya habis, timer lama dibatalkan.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
