import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';



export type FoundItem = {
    id:string;
    name: string;
    description: string;
    location: string;
    imageUri: string | null;
};   

type ItemsContextType = {
    items: FoundItem[];
    addItem: (item: FoundItem) => void;
   
};


const ItemsContext = createContext<ItemsContextType | undefined>(undefined);
export function ItemsProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<FoundItem[]>([]);

    const addItem = (item: FoundItem) => {
        setItems(prevItems => [...prevItems, item]);
       
    };

    return (
    <ItemsContext.Provider value={{ items, addItem }}>
        {children}
    </ItemsContext.Provider>
);
};



export function useItems() {
    const context = useContext(ItemsContext);

    if (context === undefined) {
        throw new Error('useItems must be used within ItemsProvider');
    }

    return context;
}

