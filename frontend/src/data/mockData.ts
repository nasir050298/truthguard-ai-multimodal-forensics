// Sample data for demo screens only. These are not real detections or measurements.

export const results: any[] = [];

export const modelSlots = [
  { id: "image-hf-vision", module: "image", name: "dima806/deepfake_vs_real_image_detection", provider: "Hugging Face (pretrained)", status: "Active", accuracy: 0, latency: "Not measured" },
  { id: "video-frame-temporal", module: "video", name: "Frame-based image deepfake classifier", provider: "Hugging Face (pretrained)", status: "Active", accuracy: 0, latency: "Not measured" },
  { id: "voice-wav2vec2", module: "voice", name: "Sara1708/deepfake-audio-wav2vec2", provider: "Hugging Face (pretrained)", status: "Active", accuracy: 0, latency: "Not measured" },
];

export const threatIntel = [
  { title: "Synthetic profile images", module: "Image", risk: "High", change: "Sample" },
  { title: "Manipulated video clips", module: "Video", risk: "High", change: "Sample" },
  { title: "Voice cloning scams", module: "Voice", risk: "Critical", change: "Sample" },
  { title: "Mixed-media misinformation", module: "Multimodal", risk: "Medium", change: "Sample" },
];

export const trendData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => ({
  day, image: 8 + (i % 3) * 3, video: 4 + (i % 4) * 2, voice: 3 + (i % 2) * 3,
}));

export const timelineData = [12, 18, 34, 71, 64, 28].map((risk, i) => ({ time: `00:${String(i * 8).padStart(2, "0")}`, risk }));

export const waveformData = [30, 55, 42, 68, 51, 37, 60, 45].map((value, i) => ({ t: i, value, artifact: Math.round(value / 3) }));
