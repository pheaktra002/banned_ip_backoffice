import { useRef, useState, useEffect } from 'react';

import { getAccessToken } from 'src/utils/axios';

import { HOST_API } from 'src/config-global';

/**
 * Custom hook to load and manage images from API with authentication
 * 
 * @param imagePath - Path to the image on the server
 * @returns The URL of the loaded image
 */
export function useAuthenticatedImage(imagePath: string | undefined): string | null {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const objectUrlRef = useRef<string | null>(null);

    useEffect(() => {
        let mounted = true;

        const loadImage = async () => {
            if (!imagePath) {
                setImageUrl(null);
                return;
            }

            try {
                const token = getAccessToken();
                const response = await fetch(`${HOST_API}/uploads/${imagePath}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    const blob = await response.blob();

                    // Revoke any previous object URL to prevent memory leaks
                    if (objectUrlRef.current) {
                        URL.revokeObjectURL(objectUrlRef.current);
                    }

                    // Create a new object URL for the image blob
                    const url = URL.createObjectURL(blob);
                    objectUrlRef.current = url;

                    if (mounted) {
                        setImageUrl(url);
                    }
                }
            } catch (error) {
                console.error('Error loading image:', error);
                if (mounted) {
                    setImageUrl(null);
                }
            }
        };

        loadImage();

        // Cleanup function
        return () => {
            mounted = false;
            // Revoke the object URL to prevent memory leaks
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current);
                objectUrlRef.current = null;
            }
        };
    }, [imagePath]);

    return imageUrl;
} 