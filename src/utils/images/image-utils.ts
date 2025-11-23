import { HOST_API } from 'src/config-global';

import { getAccessToken } from '../axios';


/**
 * Load an image from the server with authentication
 * @param imagePath - Path to the image on the server
 * @returns Promise with the local URL of the loaded image or null if failed
 */
export const loadAuthenticatedImage = async (imagePath: string | undefined): Promise<string | null> => {
    if (!imagePath) return null;

    try {
        const token = getAccessToken();
        const response = await fetch(`${HOST_API}/uploads/${imagePath}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.ok) {
            const blob = await response.blob();
            return URL.createObjectURL(blob);
        }
    } catch (error) {
        console.error('Error loading image:', error);
    }

    return null;
};

/**
 * Clean up an object URL to prevent memory leaks
 * @param url - The object URL to revoke
 */
export const revokeImageUrl = (url: string | null): void => {
    if (url) {
        URL.revokeObjectURL(url);
    }
}; 