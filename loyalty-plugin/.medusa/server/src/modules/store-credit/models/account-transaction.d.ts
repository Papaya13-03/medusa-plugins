import { TransactionType } from "../../../types";
declare const _default: import("@zjedene-medusa/framework/utils").DmlEntity<import("@zjedene-medusa/framework/utils").DMLEntitySchemaBuilder<{
    id: import("@zjedene-medusa/framework/utils").PrimaryKeyModifier<string, import("@zjedene-medusa/framework/utils").IdProperty>;
    amount: import("@zjedene-medusa/framework/utils").BigNumberProperty;
    type: import("@zjedene-medusa/framework/utils").EnumProperty<typeof TransactionType>;
    reference: import("@zjedene-medusa/framework/utils").TextProperty;
    reference_id: import("@zjedene-medusa/framework/utils").TextProperty;
    note: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
    account: import("@zjedene-medusa/framework/utils").BelongsTo<() => import("@zjedene-medusa/framework/utils").DmlEntity<import("@zjedene-medusa/framework/utils").DMLEntitySchemaBuilder<{
        id: import("@zjedene-medusa/framework/utils").PrimaryKeyModifier<string, import("@zjedene-medusa/framework/utils").IdProperty>;
        code: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
        currency_code: import("@zjedene-medusa/framework/utils").TextProperty;
        customer_id: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
        metadata: import("@zjedene-medusa/framework/utils").NullableModifier<Record<string, unknown>, import("@zjedene-medusa/framework/utils").JSONProperty>;
        transactions: import("@zjedene-medusa/framework/utils").HasMany<() => import("@zjedene-medusa/framework/utils").DmlEntity<import("@zjedene-medusa/framework/utils").DMLEntitySchemaBuilder</*elided*/ any>, {
            readonly tableName: "store_credit_account_transaction";
            readonly name: "AccountTransaction";
        }>>;
    }>, {
        readonly tableName: "store_credit_account";
        readonly name: "StoreCreditAccount";
    }>, undefined>;
    metadata: import("@zjedene-medusa/framework/utils").NullableModifier<Record<string, unknown>, import("@zjedene-medusa/framework/utils").JSONProperty>;
}>, {
    readonly tableName: "store_credit_account_transaction";
    readonly name: "AccountTransaction";
}>;
export default _default;
