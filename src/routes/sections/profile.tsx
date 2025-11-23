import ProfileIndex from 'src/pages/profile';

import AuthPage from 'src/components/customize/auth-page';

import { paths } from '../paths';


// ----------------------------------------------------------------------

export const profileRoutes = [
    {
        path: paths.profile.root,
        element: <AuthPage />,
        children: [
            { element: <ProfileIndex />, index: true },
        ],
    },
];
