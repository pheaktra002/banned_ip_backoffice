import { useRef, useState, useEffect } from 'react';

import axiosInstance from 'src/utils/axios';

import { HOST_API } from 'src/config-global';

/**
 * Custom hook to load and manage profile image from API
 * @param profilePath - Path to the profile image on the server
 * @returns The URL of the loaded profile image
 */
export function useProfileImage(profilePath: string | undefined): string | null {
    const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
    const imageUrlRef = useRef<string | null>(null);

    useEffect(() => {
        const loadProfileImage = async () => {
            if (!profilePath) return;

            try {
                const response = await axiosInstance.get(`${HOST_API}/uploads/${profilePath}`, {
                    responseType: 'blob'
                });

                if (response.status === 200) {
                    const blob = response.data;
                    const imageUrl = URL.createObjectURL(blob);
                    setProfileImageUrl(imageUrl);
                    imageUrlRef.current = imageUrl;
                }
            } catch (error) {
                console.error('Error loading profile image:', error);
            }
        };

        loadProfileImage();

        // Cleanup function to revoke object URL
        return () => {
            if (imageUrlRef.current) {
                URL.revokeObjectURL(imageUrlRef.current);
                imageUrlRef.current = null;
            }
        };
    }, [profilePath]);

    return profileImageUrl;
}
