export type StockItem = {
    id: string;
    name: string;
    quantity: number;
    price: number;
    sectionId: string;
};

export type Sale = {
    id: string;
    itemId: string;
    quantity: number;
    totalPrice: number;
    date: Date;
};

export type User = {
    id: string;
    username: string;
    password: string;
    role: 'admin' | 'attendant';
};

export type Section = {
    id: string;
    name: string;
    accountBalance: number;
};

export type DailyEntry = {
    date: Date;
    stockEntries: StockItem[];
    sales: Sale[];
};