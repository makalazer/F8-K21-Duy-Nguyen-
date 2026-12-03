import z from "zod";

export const CATEGORIES = ["electronics", "fashion", "food", "book"] as const;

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


