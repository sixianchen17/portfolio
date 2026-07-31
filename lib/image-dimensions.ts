import dimensions from "./image-dimensions.json";

type Dims = { width: number; height: number };

const map = dimensions as Record<string, Dims>;

export function getImageDims(src: string): Dims {
  return map[src] ?? { width: 1600, height: 1000 };
}
