import React, { createContext, ReactNode, useContext, useState } from 'react';

interface ScrollContextType {
  isAtTop: boolean;
  setIsAtTop: (value: boolean) => void;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export const useScrollContext = () => {
  const context = useContext(ScrollContext);
  if (context === undefined) {
    throw new Error('useScrollContext must be used within a ScrollProvider');
  }
  return context;
};

interface ScrollProviderProps {
  children: ReactNode;
}

export const ScrollProvider: React.FC<ScrollProviderProps> = ({ children }) => {
  const [isAtTop, setIsAtTop] = useState(true);

  const handleSetIsAtTop = (value: boolean) => {
    setIsAtTop(value);
  };

  return (
    <ScrollContext.Provider value={{ isAtTop, setIsAtTop: handleSetIsAtTop }}>
      {children}
    </ScrollContext.Provider>
  );
};
