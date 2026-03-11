export const MIN_NUMBER = 0
export const MAX_NUMBER = 100

export function validateNumberInput(rawValue: string, min: number, max: number): string | null {
  const normalized = rawValue.trim()

  if (!normalized) {
    return 'Please enter a valid number'
  }

  if (!/^-?\d+$/.test(normalized)) {
    return 'Please enter a whole number'
  }

  const value = Number(normalized)

  if (!Number.isFinite(value)) {
    return 'Please enter a valid number'
  }

  if (value < 0) {
    return 'Number cannot be negative'
  }

  if (value < min || value > max) {
    return `Number must be between ${min} and ${max}`
  }

  return null
}
