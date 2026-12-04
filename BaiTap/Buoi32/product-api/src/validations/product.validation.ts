import z from "zod";

export const CATEGORIES = ["electronics", "fashion", "food", "book"] as const;

export const productQuerySchema = z
    .object({
        page: z.coerce
            .number({ error: "page phải là số" })
            .int("page phải là số nguyên")
            .min(1, "page phải >= 1")
            .default(1),

        limit: z.coerce
            .number({ error: "limit phải là số" })
            .int("limit phải là số nguyên")
            .min(1, "limit phải >= 1")
            .max(100, "limit tối đa là 100")
            .default(10),

        search: z.string().trim().min(1).optional(),
        category: z.string().trim().min(1).optional(),

        minPrice: z.coerce
            .number({ error: "minPrice phải là số" })
            .min(0, "minPrice phải >= 0")
            .optional(),
        maxPrice: z.coerce
            .number({ error: "maxPrice phải là số" })
            .min(0, "maxPrice phải >= 0")
            .optional(),
    })
    .refine(
        (d) =>
            d.minPrice === undefined ||
            d.maxPrice === undefined ||
            d.minPrice <= d.maxPrice,
        { message: "minPrice không được lớn hơn maxPrice", path: ["minPrice"] },
    );

export const createProductSchema = z.strictObject({
    name: z
        .string({ error: "Tên sản phẩm phải là string" })
        .trim()
        .min(3, { error: "Tên sản phẩm phải từ 3 đến 100 ký tự " })
        .max(100, { error: "Tên sản phẩm phải từ 3 đến 100 ký tự" }),
    price: z
        .number({ error: "Giá sản phẩm phải là số nguyên dương" })
        .int({ error: "Giá sản phẩm phải là số nguyên dương" })
        .positive({ error: "Giá sản phẩm phải là số nguyên dương" })
        .max(1000000000, { error: "Giá sản phẩm nhỏ hơn 1.000.000.000" }),
    category: z.enum(CATEGORIES, {
        error: "Danh mục phải là electronics, fashion, food hoặc book",
    }),
    stock: z
        .number({ error: "Tồn kho phải là số nguyên không âm" })
        .int()
        .min(0),
    description: z
        .string({ error: "Mô tả tối đa 500 ký tự" })
        .max(500, { error: "Mô tả tối đa 500 ký tự" })
        .optional(),
});

export const updateProductShema = createProductSchema
    .partial()
    .refine((obj) => Object.keys(obj).length > 0, {
        error: "Cần gửi ít nhất 1 trường để cập nhật ",
    });

export const productIdSchema = z.object({
    id: z.coerce
        .number({ error: "id phải là số nguyên dương" })
        .int()
        .positive(),
});
