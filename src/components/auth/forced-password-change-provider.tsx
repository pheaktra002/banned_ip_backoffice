import { useMemo, useState, ReactNode, useEffect, useContext, useCallback, createContext } from 'react';

import { useAuthContext } from 'src/auth/hooks';

import ForcedPasswordChangeModal from './forced-password-change-modal';

interface ForcedPasswordChangeContextType {
  showForcedPasswordChange: (userId: number, username: string) => void;
  hideForcedPasswordChange: () => void;
  isForcedPasswordChangeOpen: boolean;
}

const ForcedPasswordChangeContext = createContext<ForcedPasswordChangeContextType | undefined>(undefined);

interface ForcedPasswordChangeProviderProps {
  children: ReactNode;
}

export function ForcedPasswordChangeProvider({ children }: ForcedPasswordChangeProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [userId, setUserId] = useState<number>();
  const [username, setUsername] = useState<string>();
  const { user, authenticated, loading } = useAuthContext();

  const showForcedPasswordChange = useCallback((id: number, name: string) => {
    setUserId(id);
    setUsername(name);
    setIsOpen(true);
  }, []);

  const hideForcedPasswordChange = useCallback(() => {
    setIsOpen(false);
    setUserId(undefined);
    setUsername(undefined);
  }, []);

  // Check if current user needs to change password
  useEffect(() => {
    // Only check when user is authenticated and not loading
    if (authenticated && !loading && user?.isNeedChangePwd === true && !isOpen) {
      if (user?.id && user?.username) {
        showForcedPasswordChange(user.id, user.username);
      }
    }
  }, [authenticated, loading, user?.isNeedChangePwd, user?.id, user?.username, isOpen, showForcedPasswordChange]);

  const value: ForcedPasswordChangeContextType = useMemo(() => ({
    showForcedPasswordChange,
    hideForcedPasswordChange,
    isForcedPasswordChangeOpen: isOpen,
  }), [showForcedPasswordChange, hideForcedPasswordChange, isOpen]);

  return (
    <ForcedPasswordChangeContext.Provider value={value}>
      {children}
      <ForcedPasswordChangeModal
        open={isOpen}
        userId={userId}
        username={username}
        onClose={hideForcedPasswordChange}
      />
    </ForcedPasswordChangeContext.Provider>
  );
}

export function useForcedPasswordChange() {
  const context = useContext(ForcedPasswordChangeContext);
  if (context === undefined) {
    throw new Error('useForcedPasswordChange must be used within a ForcedPasswordChangeProvider');
  }
  return context;
} 