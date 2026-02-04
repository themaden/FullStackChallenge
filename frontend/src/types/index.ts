import { ReactNode } from "react";

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
}

export interface CreateProductDTO {
    name: string;
    price: number;
    description: string;
    stock: number;
}