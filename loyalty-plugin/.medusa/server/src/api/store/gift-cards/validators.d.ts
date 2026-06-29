import { z } from "@zjedene-medusa/framework/zod";
export type StoreGetGiftCardsParamsType = z.infer<typeof StoreGetGiftCardParams>;
export declare const StoreGetGiftCardParams: z.ZodObject<{
    fields: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type StoreRedeemGiftCardType = z.infer<typeof StoreRedeemGiftCard>;
export declare const StoreRedeemGiftCard: z.ZodObject<{}, z.core.$strict>;
