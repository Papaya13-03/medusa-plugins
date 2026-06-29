import { z } from "@zjedene-medusa/framework/zod";
export type StoreGetStoreCreditAccountParamsType = z.infer<typeof StoreGetStoreCreditAccountsParams>;
export declare const StoreGetStoreCreditAccountParams: z.ZodObject<{}, z.core.$strip>;
export type StoreClaimStoreCreditAccountParamsType = z.infer<typeof StoreClaimStoreCreditAccountParams>;
export declare const StoreClaimStoreCreditAccountParams: z.ZodObject<{
    code: z.ZodString;
}, z.core.$strip>;
export type StoreGetStoreCreditAccountsParamsType = z.infer<typeof StoreGetStoreCreditAccountsParams>;
export declare const StoreGetStoreCreditAccountsParams: z.ZodObject<{
    currency_code: z.ZodString;
    created_at: z.ZodOptional<z.ZodUnion<readonly [any, z.ZodObject<{
        $eq: any;
        $ne: any;
        $in: any;
        $nin: any;
        $like: any;
        $ilike: any;
        $re: any;
        $contains: any;
        $gt: any;
        $gte: any;
        $lt: any;
        $lte: any;
    }, z.core.$strip>]>>;
    updated_at: z.ZodOptional<z.ZodUnion<readonly [any, z.ZodObject<{
        $eq: any;
        $ne: any;
        $in: any;
        $nin: any;
        $like: any;
        $ilike: any;
        $re: any;
        $contains: any;
        $gt: any;
        $gte: any;
        $lt: any;
        $lte: any;
    }, z.core.$strip>]>>;
    fields: z.ZodOptional<z.ZodString>;
    offset: z.ZodPipe<z.ZodTransform<unknown, unknown>, z.ZodDefault<z.ZodOptional<z.ZodNumber>>>;
    limit: z.ZodPipe<z.ZodTransform<unknown, unknown>, z.ZodDefault<z.ZodOptional<z.ZodNumber>>>;
    order: z.ZodOptional<z.ZodString> | z.ZodDefault<z.ZodOptional<z.ZodString>>;
    with_deleted: z.ZodPipe<z.ZodTransform<unknown, unknown>, z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strict>;
