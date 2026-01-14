import { create } from 'zustand';

interface UIState {
  isHeaderVisible: boolean;
  setHeaderVisible: (visible: boolean) => void;
  hasVisited: boolean;
  setHasVisited: (visited: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isHeaderVisible: true,
  setHeaderVisible: (visible) => set({ isHeaderVisible: visible }),
  hasVisited: false,
  setHasVisited: (visited) => set({ hasVisited: visited }),
}));
