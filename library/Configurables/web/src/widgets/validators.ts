import { Types } from "../types"

const JAVA_INT_MIN = -2147483648 // -2^31
const JAVA_INT_MAX = 2147483647 // 2^31 - 1
const JAVA_LONG_MIN = BigInt("-9223372036854775808") // -2^63
const JAVA_LONG_MAX = BigInt("9223372036854775807") // 2^63 - 1
const JAVA_FLOAT_MIN = -3.4e38
const JAVA_FLOAT_MAX = 3.4e38
const JAVA_DOUBLE_MIN = -1.7e308
const JAVA_DOUBLE_MAX = 1.7e308

export function intValidator(value: string): boolean {
  if (value.startsWith("-")) value = value.slice(1)
  for (const char of value) {
    if (!["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(char)) {
      return false
    }
  }
  const num = parseInt(value, 10)
  if (isNaN(num)) return false
  return num >= JAVA_INT_MIN && num <= JAVA_INT_MAX
}

export function longValidator(value: string): boolean {
  if (value.startsWith("-")) value = value.slice(1)
  for (const char of value) {
    if (!["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(char)) {
      return false
    }
  }
  const num = BigInt(value)
  return num >= JAVA_LONG_MIN && num <= JAVA_LONG_MAX
}

export function doubleValidator(value: string): boolean {
  if (value.startsWith("-")) value = value.slice(1)
  var foundDot = false
  for (const char of value) {
    if (
      !["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."].includes(char)
    ) {
      return false
    }
    if (char == ".") {
      if (!foundDot) {
        foundDot = true
      } else {
        return false
      }
    }
  }
  const num = parseFloat(value)
  if (isNaN(num)) return false
  return num >= JAVA_DOUBLE_MIN && num <= JAVA_DOUBLE_MAX
}

export function floatValidator(value: string): boolean {
  if (value.startsWith("-")) value = value.slice(1)
  var foundDot = false
  for (const char of value) {
    if (
      !["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."].includes(char)
    ) {
      return false
    }
    if (char == ".") {
      if (!foundDot) {
        foundDot = true
      } else {
        return false
      }
    }
  }
  const num = parseFloat(value)
  if (isNaN(num)) return false
  return num >= JAVA_FLOAT_MIN && num <= JAVA_FLOAT_MAX
}

export function stringValidator(value: string): boolean {
  return typeof value === "string"
}

export function charValidator(value: string): boolean {
  return stringValidator(value) && value.length === 1
}

export function anyValidator(type: Types) {
  switch (type) {
    case Types.INT:
      return intValidator
    case Types.LONG:
      return longValidator
    case Types.DOUBLE:
      return doubleValidator
    case Types.FLOAT:
      return floatValidator
    case Types.STRING:
      return stringValidator
    case Types.CHAR:
      return charValidator
    default:
      return stringValidator
  }
}
