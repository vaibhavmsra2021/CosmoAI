import { useCallback, useRef, useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';

export const useScrollPosition = () => {
  const [isAtTop, setIsAtTop] = useState(true);
  const scrollY = useRef(0);

  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    
    // Check if we're at the top (within 10px threshold)
    const atTop = currentScrollY <= 10;
    
    // Only update state if the "at top" status has changed
    if (atTop !== isAtTop) {
      setIsAtTop(atTop);
    }
    
    scrollY.current = currentScrollY;
  }, [isAtTop]);

  return {
    isAtTop,
    handleScroll,
  };
};
