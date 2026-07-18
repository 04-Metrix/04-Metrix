export function createActivity(type, description) {
  return {
    id: Date.now(),
    type,
    description,
    date: "Just now",
  }
}
