import { ReactNode } from "react";

export interface Product {
    price: ReactNode;
    id: number;
    name: string;
    description: string;
    stock: number;
}

export interface CreateProductDTO {
    name: string;
    price: number;
    description: string;
    stock: number;
}