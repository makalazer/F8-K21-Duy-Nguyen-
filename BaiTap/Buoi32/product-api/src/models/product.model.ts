import { create } from "node:domain";
import { CreateProductInput, Product } from "../types/index.js";
import ApiError from "../utils/ApiError.js";
import { productQuerySchema } from "../validations/product.validation.js";

export let products: Product[] = [
    {
        id: 1,
        name: "iPhone 15",
        price: 22990000,
        category: "electronics",
        stock: 25,
        description: "Điện thoại Apple, màn hình 6.1 inch, chip A16",
        createdAt: "2026-11-01T08:00:00.000Z",
    },
    {
        id: 2,
        name: "Laptop Dell Inspiron 15",
        price: 15490000,
        category: "electronics",
        stock: 12,
        description: "Core i5, RAM 16GB, SSD 512GB",
        createdAt: "2026-11-01T09:30:00.000Z",
    },
    {
        id: 3,
        name: "Tai nghe Sony WH-1000XM5",
        price: 7990000,
        category: "electronics",
        stock: 30,
        description: "Tai nghe chống ồn chủ động",
        createdAt: "2026-11-02T10:15:00.000Z",
    },
    {
        id: 4,
        name: "Chuột Logitech MX Master 3S",
        price: 2290000,
        category: "electronics",
        stock: 45,
        createdAt: "2026-11-02T14:00:00.000Z",
    },
    {
        id: 5,
        name: "Bàn phím cơ Keychron K2",
        price: 1890000,
        category: "electronics",
        stock: 0,
        description: "Bàn phím không dây, switch brown",
        createdAt: "2026-11-03T07:45:00.000Z",
    },

    {
        id: 6,
        name: "Áo thun cotton basic",
        price: 199000,
        category: "fashion",
        stock: 120,
        description: "Áo thun nam nữ, chất liệu cotton 100%",
        createdAt: "2026-11-03T11:20:00.000Z",
    },
    {
        id: 7,
        name: "Quần jeans slim fit",
        price: 450000,
        category: "fashion",
        stock: 60,
        createdAt: "2026-11-04T08:10:00.000Z",
    },
    {
        id: 8,
        name: "Giày sneaker trắng",
        price: 890000,
        category: "fashion",
        stock: 35,
        description: "Giày thể thao phối đồ dễ dàng",
        createdAt: "2026-11-04T13:40:00.000Z",
    },
    {
        id: 9,
        name: "Áo khoác gió chống nước",
        price: 520000,
        category: "fashion",
        stock: 18,
        createdAt: "2026-11-05T09:00:00.000Z",
    },
    {
        id: 10,
        name: "Balo laptop chống sốc",
        price: 350000,
        category: "fashion",
        stock: 50,
        description: "Ngăn laptop 15.6 inch, có cổng sạc USB",
        createdAt: "2026-11-05T16:25:00.000Z",
    },

    {
        id: 11,
        name: "Cà phê rang xay Arabica 500g",
        price: 185000,
        category: "food",
        stock: 80,
        description: "Rang vừa, hương thơm nhẹ",
        createdAt: "2026-11-06T07:30:00.000Z",
    },
    {
        id: 12,
        name: "Trà ô long túi lọc",
        price: 95000,
        category: "food",
        stock: 100,
        createdAt: "2026-11-06T10:00:00.000Z",
    },
    {
        id: 13,
        name: "Mật ong rừng nguyên chất 1L",
        price: 280000,
        category: "food",
        stock: 40,
        description: "Mật ong thu hoạch tự nhiên",
        createdAt: "2026-11-07T08:50:00.000Z",
    },
    {
        id: 14,
        name: "Hạt điều rang muối 500g",
        price: 160000,
        category: "food",
        stock: 0,
        createdAt: "2026-11-07T15:10:00.000Z",
    },
    {
        id: 15,
        name: "Bánh quy bơ hộp thiếc",
        price: 120000,
        category: "food",
        stock: 75,
        description: "Hộp quà tặng 400g",
        createdAt: "2026-11-08T09:20:00.000Z",
    },

    {
        id: 16,
        name: "Sách Clean Code",
        price: 250000,
        category: "book",
        stock: 5,
        description: "Nghệ thuật viết code sạch của Robert C. Martin",
        createdAt: "2026-11-08T11:00:00.000Z",
    },
    {
        id: 17,
        name: "Đắc Nhân Tâm",
        price: 86000,
        category: "book",
        stock: 200,
        createdAt: "2026-11-09T08:30:00.000Z",
    },
    {
        id: 18,
        name: "Nhà Giả Kim",
        price: 79000,
        category: "book",
        stock: 150,
        description: "Tiểu thuyết của Paulo Coelho",
        createdAt: "2026-11-09T14:15:00.000Z",
    },
    {
        id: 19,
        name: "Lập trình JavaScript nâng cao",
        price: 189000,
        category: "book",
        stock: 22,
        createdAt: "2026-11-10T10:45:00.000Z",
    },
    {
        id: 20,
        name: "Thinking, Fast and Slow",
        price: 215000,
        category: "book",
        stock: 8,
        description: "Sách tâm lý học hành vi của Daniel Kahneman",
        createdAt: "2026-11-10T17:00:00.000Z",
    },
];

const nextId = () => products.length + 1; // 21

export const productModel = {
    async findAll(query: unknown) {
        const { page, limit, search, category, minPrice, maxPrice } =
            productQuerySchema.parse(query);
        let result = products; // thay bằng nguồn dữ liệu của bạn

        if (search) {
            const keyword = search.toLowerCase();
            result = result.filter((p) =>
                p.name.toLowerCase().includes(keyword),
            );
        }
        if (category) {
            result = result.filter(
                (p) => p.category.toLowerCase() === category.toLowerCase(),
            );
        }
        if (minPrice !== undefined)
            result = result.filter((p) => p.price >= minPrice);
        if (maxPrice !== undefined)
            result = result.filter((p) => p.price <= maxPrice);

        const total = result.length;
        const start = (page - 1) * limit;

        const data = {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            data: result.slice(start, start + limit),
        };

        return data;
    },

    async find(id: number) {
        const result = products.find((product) => product.id === id);
        if (!result) {
            throw new ApiError(404, "Không tìm thấy sản phẩm");
        }
        return products.find((product) => product.id === id);
    },

    async create(product: CreateProductInput) {
        const createdAt = new Date().toISOString();
        const newProduct = {
            ...product,
            id: nextId(),
            createdAt: createdAt,
        };
        products.push(newProduct);
        return newProduct;
    },

    async update(data: any, id: number) {
        const product =
            products[products.findIndex((product) => product.id === id)];
        console.log(product);
        if (!product) {
            console.log("error");
            throw new ApiError(404, "User id not found");
        }
        const updatedProduct = { ...product, ...data };
        products[products.findIndex((product) => product.id === id)] =
            updatedProduct;
        return updatedProduct;
    },

    async delete(id: number) {
        products = products.filter((product) => product.id !== id);
    },
};
