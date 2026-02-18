import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
})

export const analyzeEmail = async (payload) => {
  const { data } = await API.post('/analyze-email', payload)
  return data
}

export const uploadEml = async (file) => {
  const form = new FormData()
  form.append('file', file)
  const { data } = await API.post('/upload-eml', form, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const downloadPdfReport = async (payload) => {
  const response = await API.post('/report-pdf', payload, { responseType: 'blob' })
  return response.data
}
