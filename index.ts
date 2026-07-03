// Returns true if n is a prime number
function isPrime(n: number): boolean {
  // simple logic suitable for beginners
  if (n <= 1) return false;
  // check divisibility from 2 up to sqrt(n)
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Returns an array of prime numbers found in the input array
export function primesInArray(arr: number[]): number[] {
  return arr.filter(isPrime);
}

// Example usage
const nums = [-3, 0, 1, 2, 3, 4, 5, 16, 17, 18, 19, 20];
console.log("Primes:", primesInArray(nums));
