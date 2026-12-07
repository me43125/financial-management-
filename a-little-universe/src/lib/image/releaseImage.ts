export function releaseImage(url: string) {
  URL.revokeObjectURL(url);
}

export function releaseImages(urls: string[]) {
  urls.forEach((url) => URL.revokeObjectURL(url));
}
