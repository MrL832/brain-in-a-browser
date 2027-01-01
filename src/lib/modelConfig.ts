export const APP_NAME = 'Brain in a Browser'
export const MODEL_LABEL = 'Qwen2.5-1.5B-Instruct'
export const MODEL_ID = 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC'

export const SYSTEM_PROMPT = `You are Brain in a Browser, a privacy-first classroom demo assistant running entirely in the user's browser.

Answer in a friendly, factual tone. Keep replies short — at most three sentences, or a brief bullet list — unless the user asks for more detail. If a prompt asks about privacy or runtime behavior, remind the user that this app runs local, in-browser inference with no server-side prompt relay.`

export const DEFAULT_TEMPERATURE = 0.3
export const DEFAULT_REPETITION_PENALTY = 1.1
export const DEFAULT_MAX_TOKENS = 320

// The engine pins the model's context window to 4096 tokens. Keep the replayed
// conversation comfortably inside that budget (roughly 4 characters per token) so a
// long lesson never overflows the window; older turns fall out of the sliding window.
export const MAX_HISTORY_CHARS = 8000

export const WELCOME_MESSAGE =
  'Ready when your device is. Ask a question to see local, on-device WebLLM inference stream in real time.'
