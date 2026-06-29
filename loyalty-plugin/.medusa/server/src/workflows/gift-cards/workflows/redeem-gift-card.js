"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redeemGiftCardWorkflow = exports.validateGiftCardRedeemStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
const create_store_credit_accounts_1 = require("../../store-credit/steps/create-store-credit-accounts");
const credit_accounts_1 = require("../../store-credit/workflows/credit-accounts");
const update_gift_cards_1 = require("./update-gift-cards");
/**
 * This step validates that a gift card can be redeemed. It throws an error if the
 * gift card is already redeemed or already has an associated store credit account.
 *
 * @example
 * const data = validateGiftCardRedeemStep({
 *   giftCard: {
 *     id: "gc_123",
 *     status: GiftCardStatus.ACTIVE,
 *     // other gift card properties...
 *   },
 *   giftCardStoreCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 *   input: { gift_card_id: "gc_123" },
 * })
 */
exports.validateGiftCardRedeemStep = (0, workflows_sdk_1.createStep)("validate-gift-card-redeem", async function ({ giftCardStoreCreditAccount, giftCard, }) {
    if (giftCard.status === types_1.GiftCardStatus.REDEEMED) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Gift card is already redeemed");
    }
    if (giftCardStoreCreditAccount) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Gift card already has a store credit account");
    }
});
/**
 * This workflow redeems a gift card by creating an anonymous store credit account,
 * crediting it with the gift card's value, and marking the gift card as redeemed.
 * It throws an error if the gift card is already redeemed or already has an
 * associated store credit account.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around gift card redemption.
 *
 * @example
 * const { result } = await redeemGiftCardWorkflow(container)
 *   .run({
 *     input: {
 *       gift_card_id: "gc_123",
 *     },
 *   })
 *
 * @summary
 *
 * Redeem a gift card and create a backing store credit account.
 */
exports.redeemGiftCardWorkflow = (0, workflows_sdk_1.createWorkflow)("redeem-gift-card", function (input) {
    const giftCardQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        filters: { id: input.gift_card_id },
        fields: ["id", "code", "status", "value", "currency_code"],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-gift-card-query" });
    const giftCard = (0, workflows_sdk_1.transform)({ giftCardQuery }, ({ giftCardQuery }) => {
        return giftCardQuery.data[0];
    });
    const giftCardStoreCreditAccountQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card_store_credit_account",
        filters: {
            gift_card_id: giftCard.id,
        },
        fields: ["id", "store_credit_account_id"],
    }).config({ name: "get-gift-card-store-credit-account-query" });
    const giftCardStoreCreditAccount = (0, workflows_sdk_1.transform)({ giftCardStoreCreditAccountQuery }, ({ giftCardStoreCreditAccountQuery }) => giftCardStoreCreditAccountQuery.data?.[0]);
    (0, exports.validateGiftCardRedeemStep)({
        giftCardStoreCreditAccount,
        giftCard,
        input,
    });
    const createdStoreCreditAccounts = (0, create_store_credit_accounts_1.createStoreCreditAccountsStep)([
        {
            currency_code: giftCard.currency_code,
        },
    ]);
    const createdStoreCreditAccount = (0, workflows_sdk_1.transform)({ createdStoreCreditAccounts }, ({ createdStoreCreditAccounts }) => {
        return createdStoreCreditAccounts[0];
    });
    const linkToCreate = (0, workflows_sdk_1.transform)({ giftCard, createdStoreCreditAccount }, ({ giftCard, createdStoreCreditAccount }) => {
        return [
            {
                [types_1.PluginModule.LOYALTY]: { gift_card_id: giftCard.id },
                [types_1.PluginModule.STORE_CREDIT]: {
                    store_credit_account_id: createdStoreCreditAccount.id,
                },
            },
        ];
    });
    core_flows_1.createLinksWorkflow.runAsStep({ input: linkToCreate });
    credit_accounts_1.creditAccountsWorkflow.runAsStep({
        input: [
            {
                account_id: createdStoreCreditAccount.id,
                amount: giftCard.value,
                note: "Gift card redemption",
                reference: "gift_card",
                reference_id: giftCard.code,
            },
        ],
    });
    update_gift_cards_1.updateGiftCardsWorkflow.runAsStep({
        input: [
            {
                id: giftCard.id,
                status: types_1.GiftCardStatus.REDEEMED,
            },
        ],
    });
    const accountQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        filters: { id: createdStoreCreditAccount.id },
        fields: ["id", "debits", "credits", "code", "transactions.*"],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-account-query" });
    const account = (0, workflows_sdk_1.transform)({ accountQuery }, ({ accountQuery }) => accountQuery.data[0]);
    return new workflows_sdk_1.WorkflowResponse(account);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVkZWVtLWdpZnQtY2FyZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3MvZ2lmdC1jYXJkcy93b3JrZmxvd3MvcmVkZWVtLWdpZnQtY2FyZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyREFBOEQ7QUFDOUQsa0VBRzJDO0FBQzNDLDJFQUtpRDtBQUNqRCwwQ0FNd0I7QUFDeEIsd0dBQXNHO0FBQ3RHLGtGQUFzRjtBQUN0RiwyREFBOEQ7QUFvQjlEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FrQkc7QUFDVSxRQUFBLDBCQUEwQixHQUFHLElBQUEsMEJBQVUsRUFDbEQsMkJBQTJCLEVBQzNCLEtBQUssV0FBVyxFQUNkLDBCQUEwQixFQUMxQixRQUFRLEdBQ3dCO0lBQ2hDLElBQUksUUFBUSxDQUFDLE1BQU0sS0FBSyxzQkFBYyxDQUFDLFFBQVEsRUFBRSxDQUFDO1FBQ2hELE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLCtCQUErQixDQUNoQyxDQUFDO0lBQ0osQ0FBQztJQUVELElBQUksMEJBQTBCLEVBQUUsQ0FBQztRQUMvQixNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5Qiw4Q0FBOEMsQ0FDL0MsQ0FBQztJQUNKLENBQUM7QUFDSCxDQUFDLENBQ0YsQ0FBQztBQUVGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQW9CRztBQUNVLFFBQUEsc0JBQXNCLEdBQUcsSUFBQSw4QkFBYyxFQUNsRCxrQkFBa0IsRUFDbEIsVUFBVSxLQUFrQztJQUMxQyxNQUFNLGFBQWEsR0FBRyxJQUFBLDhCQUFpQixFQUFDO1FBQ3RDLE1BQU0sRUFBRSxXQUFXO1FBQ25CLE9BQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFLLENBQUMsWUFBWSxFQUFFO1FBQ25DLE1BQU0sRUFBRSxDQUFDLElBQUksRUFBRSxNQUFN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