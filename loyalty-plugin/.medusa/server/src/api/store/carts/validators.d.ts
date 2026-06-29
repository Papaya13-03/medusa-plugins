import { z } from "@zjedene-medusa/framework/zod";
export type StoreAddGiftCardToCartType = z.infer<typeof StoreAddGiftCardToCart>;
export declare const StoreAddGiftCardToCart: z.ZodObject<{
    code: z.ZodString;
}, z.core.$strict>;
export type StoreRemoveGiftCardFromCartType = z.infer<typeof StoreRemoveGiftCardFromCart>;
export declare const StoreRemoveGiftCardFromCart: z.ZodObject<{
    code: z.ZodString;
}, z.core.$strict>;
export type StoreAddStoreCreditsToCartType = z.infer<typeof StoreAddStoreCreditsToCart>;
export declare const StoreAddStoreCreditsToCart: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
