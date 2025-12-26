export type Stock = {
    id: number;
    name: string;
    quantity: number;
    price: number;
    sectionId: number;
};

export type Sale = {
    id: number;
    stockId: number;
    quantity: number;
    totalPrice: number;
    date: Date;
};

export type User = {
    id: number;
    username: string;
    password: string;
    role: 'admin' | 'attendant';
};

export type Section = {
    id: number;
    name: string;
    accountBalance: number;
};

export type ProfitLoss = {
    totalSales: number;
    totalExpenses: number;
    profit: number;
};