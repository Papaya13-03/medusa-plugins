"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmCartCreditLinesWorkflow = exports.validateStoreCreditAccountStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const debit_accounts_1 = require("../../store-credit/workflows/debit-accounts");
/**
 * This step validates that all gift cards on the cart have a positive balance.
 * It throws an error for any gift card with zero or negative balance.
 *
 * @example
 * const data = validateStoreCreditAccountStep({
 *   giftCards: [
 *     {
 *       id: "gc_123",
 *       code: "GC-XXXX",
 *       // other gift card properties...
 *     }
 *   ],
 *   giftCardsBalanceMap: {
 *     "GC-XXXX": {
 *       balance: 100,
 *       credit: 150,
 *       debit: 50,
 *     }
 *   },
 * })
 */
exports.validateStoreCreditAccountStep = (0, workflows_sdk_1.createStep)("validate-store-credit-account", async function ({ giftCards, giftCardsBalanceMap, }) {
    for (const giftCard of giftCards) {
        const stats = giftCardsBalanceMap[giftCard.code];
        if (utils_1.MathBN.convert(stats.balance).lte(0)) {
            throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${giftCard.code}) has no balance`);
        }
    }
});
/**
 * This workflow confirms the credit lines of a cart by debiting the associated
 * store credit and gift card accounts for the credit line amounts. It is typically
 * called before payment authorization to lock in the store credit usage.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around confirming cart credit lines.
 *
 * @example
 * const { result } = await confirmCartCreditLinesWorkflow(container)
 *   .run({
 *     input: {
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Confirm and debit the credit lines on a cart.
 */
exports.confirmCartCreditLinesWorkflow = (0, workflows_sdk_1.createWorkflow)("confirm-cart-credit-lines", function (input) {
    const cartQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: [
            "id",
            "customer_id",
            "currency_code",
            "credit_lines.id",
            "credit_lines.reference",
            "credit_lines.reference_id",
            "credit_lines.amount",
            "gift_cards.code",
        ],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-existing-cart-query" });
    const cart = (0, workflows_sdk_1.transform)({ cartQuery }, ({ cartQuery }) => {
        return cartQuery.data[0];
    });
    const giftCardIds = (0, workflows_sdk_1.transform)({ cart }, ({ cart }) => {
        return cart.gift_cards.map((gc) => gc.id);
    });
    const storeCreditAccountsQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card_store_credit_account",
        filters: { gift_card_id: giftCardIds },
        fields: ["gift_card_id", "store_credit_account_id"],
    }).config({ name: "get-store-credit-account-query" });
    const storeCreditAccountsMap = (0, workflows_sdk_1.transform)({ storeCreditAccountsQuery }, ({ storeCreditAccountsQuery }) => {
        return storeCreditAccountsQuery.data.reduce((acc, curr) => {
            acc[curr.gift_card_id] = curr.store_credit_account_id;
            return acc;
        }, {});
    });
    const debitAccountsInput = (0, workflows_sdk_1.transform)({ cart, storeCreditAccountsMap }, ({ cart, storeCreditAccountsMap }) => {
        return (cart.credit_lines || [])
            .filter((cl) => cl.reference === "store-credit" || cl.reference === "gift-card")
            .map((cl) => {
            const storeCreditAccount = storeCreditAccountsMap[cl.reference_id];
            return {
                account_id: storeCreditAccount || cl.reference_id,
                amount: cl.amount,
                reference: "cart",
                reference_id: cart.id,
                note: "Gift card usage",
            };
        });
    });
    debit_accounts_1.debitAccountsWorkflow.runAsStep({
        input: debitAccountsInput,
    });
    return new workflows_sdk_1.WorkflowResponse([]);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlybS1jYXJ0LWNyZWRpdC1saW5lcy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3MvY2FydHMvd29ya2Zsb3dzL2NvbmZpcm0tY2FydC1jcmVkaXQtbGluZXMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkRBQXNFO0FBQ3RFLGtFQUFzRTtBQUN0RSwyRUFLaUQ7QUFHakQsZ0ZBQW9GO0FBZ0JwRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBcUJHO0FBQ1UsUUFBQSw4QkFBOEIsR0FBRyxJQUFBLDBCQUFVLEVBQ3RELCtCQUErQixFQUMvQixLQUFLLFdBQVcsRUFDZCxTQUFTLEVBQ1QsbUJBQW1CLEdBQ2lCO0lBQ3BDLEtBQUssTUFBTSxRQUFRLElBQUksU0FBUyxFQUFFLENBQUM7UUFDakMsTUFBTSxLQUFLLEdBQUcsbUJBQW1CLENBQUMsUUFBUSxDQUFDLElBQUksQ0FBQyxDQUFDO1FBRWpELElBQUksY0FBTSxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsT0FBTyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUM7WUFDekMsTUFBTSxJQUFJLG1CQUFXLENBQ25CLG1CQUFXLENBQUMsS0FBSyxDQUFDLFlBQVksRUFDOUIsY0FBYyxRQUFRLENBQUMsSUFBSSxrQkFBa0IsQ0FDOUMsQ0FBQztRQUNKLENBQUM7SUFDSCxDQUFDO0FBQ0gsQ0FBQyxDQUNGLENBQUM7QUFZRjs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQW1CRztBQUNVLFFBQUEsOEJBQThCLEdBQUcsSUFBQSw4QkFBYyxFQUMxRCwyQkFBMkIsRUFDM0IsVUFBVSxLQUEwQztJQUNsRCxNQUFNLFNBQVMsR0FBRyxJQUFBLDhCQUFpQixFQUFDO1FBQ2xDLE1BQU0sRUFBRSxNQUFNO1FBQ2QsT0FBTyxFQUFFLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxPQUFPLEVBQUU7UUFDOUIsTUFBTSxFQUFFO1lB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