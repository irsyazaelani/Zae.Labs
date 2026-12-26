import { createArtJob, type ArtRecipe } from "./folder-art"

export type ArtRequest = { id: number; recipe: ArtRecipe; seed: number; w: number; h: number }
export type ArtReply = { id: number; w: number; h: number; pixels: Uint8ClampedArray<ArrayBuffer> }

self.onmessage = (e: MessageEvent<ArtRequest>) => {
  const { id, recipe, seed, w, h } = e.data
  const job = createArtJob(w, h, recipe, seed)
  while (!job.step(64));
  const reply = { id, w: job.width, h: job.height, pixels: job.pixels }
  self.postMessage(reply, { transfer: [job.pixels.buffer] })
}
