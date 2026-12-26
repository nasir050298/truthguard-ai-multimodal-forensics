import { env } from "../config/env";
import { ModelSlot, ModuleType } from "../types";

// accuracy 0 means "not tested yet". Add a number only after evaluating the model.
const endpoint = (base: string) => `${base.replace(/\/$/, "")}/analyze`;

export const modelRegistry: ModelSlot[] = [
  { id: "image-hf-vision", module: "image", name: "dima806/deepfake_vs_real_image_detection", provider: "Hugging Face (pretrained)", status: "Active", accuracy: 0, latency: "Not measured", endpoint: endpoint(env.IMAGE_SERVICE_URL) },
  { id: "video-frame-temporal", module: "video", name: "Frame-based image deepfake classifier", provider: "Hugging Face (pretrained)", status: "Active", accuracy: 0, latency: "Not measured", endpoint: endpoint(env.VIDEO_SERVICE_URL) },
  { id: "voice-wav2vec2", module: "voice", name: "Sara1708/deepfake-audio-wav2vec2", provider: "Hugging Face (pretrained)", status: "Active", accuracy: 0, latency: "Not measured", endpoint: endpoint(env.VOICE_SERVICE_URL) },
];

export function getDefaultModel(module: ModuleType): ModelSlot {
  return modelRegistry.find((m) => m.module === module)!;
}
