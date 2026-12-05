import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
interface ShopPreferences { deliveryNote: string; compactCards: boolean }
type PreferencesAction = { type: 'SET_NOTE'; payload: string } | { type: 'TOGGLE_COMPACT' };
const initialState: ShopPreferences = { deliveryNote: '', compactCards: false };
function preferencesReducer(state: ShopPreferences, action: PreferencesAction): ShopPreferences {
  switch (action.type) {
    case 'SET_NOTE': return { ...state, deliveryNote: action.payload };
    case 'TOGGLE_COMPACT': return { ...state, compactCards: !state.compactCards };
    default: return state;
  }
}
const ShopContext = createContext<{ preferences: ShopPreferences; dispatch: Dispatch<PreferencesAction> } | null>(null);
export function ShopProvider({ children }: { children: ReactNode }) {
  const [preferences, dispatch] = useReducer(preferencesReducer, initialState);
  return <ShopContext.Provider value={{ preferences, dispatch }}>{children}</ShopContext.Provider>;
}
export function useShopPreferences() {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShopPreferences must be used inside ShopProvider');
  return context;
}
