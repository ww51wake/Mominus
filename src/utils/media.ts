import type { ImageMetadata } from 'astro';

export type CoverImage = ImageMetadata | string;

export function isImageMetadata(image?: CoverImage): image is ImageMetadata {
    return typeof image === 'object' && image !== null && 'src' in image;
}

export function getImageSrc(image?: CoverImage): string | undefined {
    return typeof image === 'string' ? image : image?.src;
}
