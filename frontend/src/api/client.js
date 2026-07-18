import axios from "axios"

const client = axios.create({
  baseURL: "http://127.0.0.1:8000",
})

export function sendChatMessage(message) {
  return client.post("/api/chat", { message })
}

export function ingestFile(file) {
  const formData = new FormData()
  formData.append("file", file)
  return client.post("/api/ingest", formData)
}

export function ingestLink(url) {
  return client.post("/api/ingest-link", { url })
}

export default client
