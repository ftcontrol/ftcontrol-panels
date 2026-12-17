import type { ExtendedType } from "../../types"

export function normalizeQuery(value: string) {
  return value.trim().toLowerCase()
}

export function matchesText(value: string, query: string) {
  return value.toLowerCase().includes(query)
}

export function matchesField(item: ExtendedType, query: string): boolean {
  return (
    matchesText(item.fieldName, query) ||
    (item.customValues?.some((child) => matchesField(child, query)) ?? false)
  )
}
