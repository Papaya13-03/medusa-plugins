declare const LoyaltyModuleService_base: import("@zjedene-medusa/framework/utils").MedusaServiceReturnType<import("@zjedene-medusa/framework/utils").ModelConfigurationsToConfigTemplate<{
    readonly GiftCard: import("@zjedene-medusa/framework/utils").DmlEntity<import("@zjedene-medusa/framework/utils").DMLEntitySchemaBuilder<{
        id: import("@zjedene-medusa/framework/utils").PrimaryKeyModifier<string, import("@zjedene-medusa/framework/utils").IdProperty>;
        status: import("@zjedene-medusa/framework/utils").EnumProperty<typeof import("../../types").GiftCardStatus>;
        value: import("@zjedene-medusa/framework/utils").BigNumberProperty;
        code: import("@zjedene-medusa/framework/utils").TextProperty;
        currency_code: import("@zjedene-medusa/framework/utils").TextProperty;
        expires_at: import("@zjedene-medusa/framework/utils").NullableModifier<Date, import("@zjedene-medusa/framework/utils").DateTimeProperty>;
        reference_id: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
        reference: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
        line_item_id: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
        note: import("@zjedene-medusa/framework/utils").NullableModifier<string, import("@zjedene-medusa/framework/utils").TextProperty>;
        metadata: import("@zjedene-medusa/framework/utils").NullableModifier<Record<string, unknown>, import("@zjedene-medusa/framework/utils").JSONProperty>;
    }>, {
        readonly tableName: "loyalty_gift_card";
        readonly name: "GiftCard";
    }>;
}>>;
declare class LoyaltyModuleService extends LoyaltyModuleService_base {
}
export default LoyaltyModuleService;
