export type Category = "electronics" | "fashion" | "food" | "book";

export interface Product {
    id: number;
    name: string;
    price: number;
    category: Category;
    stock: number;
    description?: string;
    createdAt: string;
}

type CreateProductInput = Omit<Product, "id" | "createdAt">;
