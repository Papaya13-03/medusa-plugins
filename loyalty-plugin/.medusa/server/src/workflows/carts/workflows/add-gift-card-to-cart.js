"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addGiftCardToCartWorkflow = exports.validateCartGiftCardStep = exports.retrieveGiftCardBalanceStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
const validate_gift_card_balances_1 = require("../steps/validate-gift-card-balances");
/**
 * This step retrieves the balance of a single gift card from its associated store
 * credit account. Returns a map of the gift card code to its account stats.
 *
 * @example
 * const data = retrieveGiftCardBalanceStep({
 *   storeCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 *   giftCard: {
 *     id: "gc_123",
 *     code: "GC-XXXX",
 *     // other gift card properties...
 *   },
 * })
 */
exports.retrieveGiftCardBalanceStep = (0, workflows_sdk_1.createStep)("retrieve-gift-cards-balance", async function ({ storeCreditAccount, giftCard, }, { container }) {
    const accountBalanceMap = {};
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    const giftCardBalance = await module.retrieveAccountStats({
        account_id: storeCreditAccount.id,
    });
    accountBalanceMap[giftCard.code] = giftCardBalance;
    return new workflows_sdk_1.StepResponse(accountBalanceMap);
});
/**
 * Validate if the gift card exists.
 */
const validateGiftCardStep = (0, workflows_sdk_1.createStep)("validate-gift-card", async function ({ giftCard, input, }) {
    if (!giftCard) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${input.code}) not found`);
    }
});
/**
 * This step validates that gift cards can be added to a cart. It throws an error
 * if a gift card is already applied to the cart or if the gift card currency does
 * not match the cart's currency.
 *
 * @example
 * const data = validateCartGiftCardStep({
 *   cart: {
 *     id: "cart_123",
 *     gift_cards: [
 *       { code: "GC-XXXX-XXXX" },
 *       // other gift cards applied to the cart...
 *     ],
 *     currency_code: "usd",
 *     // other cart properties...
 *   },
 *   giftCards: [...],
 * })
 */
exports.validateCartGiftCardStep = (0, workflows_sdk_1.createStep)("validate-cart-gift-card", async function ({ cart, giftCards, }) {
    for (const giftCard of giftCards) {
        const cartGiftCard = cart.gift_cards.find((gc) => gc.code.includes(giftCard.code));
        if (cartGiftCard) {
            throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${giftCard.code}) already applied to cart`);
        }
        if (giftCard.currency_code !== cart.currency_code) {
            throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${giftCard.code}) currency does not match cart currency`);
        }
    }
});
/**
 * This workflow applies a gift card to a cart by creating a credit line for the
 * gift card's balance and linking the gift card to the cart. It validates that
 * the gift card exists, has sufficient balance, and can be applied to the cart.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around adding gift cards to carts.
 *
 * @example
 * const { result } = await addGiftCardToCartWorkflow(container)
 *   .run({
 *     input: {
 *       code: "GC-XXXX-XXXX",
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Apply a gift card to a cart.
 */
exports.addGiftCardToCartWorkflow = (0, workflows_sdk_1.createWorkflow)("add-gift-card-to-cart", function (input) {
    const cartQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: ["id", "currency_code", "total", "gift_cards.code"],
    }).config({ name: "get-cart-query" });
    const cart = (0, workflows_sdk_1.transform)({ cartQuery }, ({ cartQuery }) => {
        return cartQuery.data[0];
    });
    const giftCardQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        filters: { code: input.code },
        fields: ["id", "code", "status", "currency_code"],
    }).config({ name: "get-gift-card-query" });
    const giftCard = (0, workflows_sdk_1.transform)({ giftCardQuery }, ({ giftCardQuery }) => {
        return giftCardQuery.data[0];
    });
    validateGiftCardStep({ giftCard, input });
    const giftCards = (0, workflows_sdk_1.transform)({ giftCardQuery }, ({ giftCardQuery }) => {
        return giftCardQuery.data;
    });
    (0, exports.validateCartGiftCardStep)({ cart, giftCards });
    const giftCardStoreCreditAccountQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card_store_credit_account",
        filters: {
            gift_card_id: giftCard.id,
        },
        fields: ["id", "store_credit_account_id"],
    }).config({ name: "get-gift-card-store-credit-account-query" });
    const giftCardStoreCreditAccount = (0, workflows_sdk_1.transform)({ giftCardStoreCreditAccountQuery }, ({ giftCardStoreCreditAccountQuery }) => giftCardStoreCreditAccountQuery.data[0]);
    const storeCreditAccountQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        filters: {
            id: giftCardStoreCreditAccount.store_credit_account_id,
            currency_code: cart.currency_code,
        },
        fields: ["id", "balance"],
    }).config({ name: "get-store-credit-account-query" });
    const storeCreditAccount = (0, workflows_sdk_1.transform)({ storeCreditAccountQuery }, ({ storeCreditAccountQuery }) => {
        return storeCreditAccountQuery.data[0];
    });
    const giftCardsBalanceMap = (0, exports.retrieveGiftCardBalanceStep)({
        storeCreditAccount,
        giftCard,
    });
    (0, validate_gift_card_balances_1.validateGiftCardBalancesStep)({
        giftCards,
        giftCardsBalanceMap,
    });
    const creditLinesToCreate = (0, workflows_sdk_1.transform)({ giftCardsBalanceMap, giftCards, cart }, ({ giftCardsBalanceMap, giftCards, cart }) => {
        const creditLinesData = [];
        for (const giftCard of giftCards) {
            const stats = giftCardsBalanceMap[giftCard.code];
            const amount = utils_1.MathBN.min(stats.balance, cart.total);
            if (amount.gt(0)) {
                creditLinesData.push({
                    cart_id: cart.id,
                    amount: amount.toNumber(),
                    reference: "gift-card",
                    reference_id: giftCard.id,
                    metadata: {},
                });
            }
        }
        return creditLinesData;
    });
    const creditLines = core_flows_1.createCartCreditLinesWorkflow.runAsStep({
        input: creditLinesToCreate,
    });
    const linksToCreate = (0, workflows_sdk_1.transform)({ creditLines, cart }, ({ creditLines, cart }) => {
        const links = creditLines
            .filter((creditLine) => creditLine.reference === "gift-card")
            .map((creditLine) => ({
            [utils_1.Modules.CART]: { cart_id: cart.id },
            [types_1.PluginModule.LOYALTY]: { gift_card_id: creditLine.reference_id },
        }));
        return links;
    });
    core_flows_1.createLinksWorkflow.runAsStep({ input: linksToCreate });
    core_flows_1.refreshCartItemsWorkflow.runAsStep({
        input: { cart_id: input.cart_id },
    });
    return new workflows_sdk_1.WorkflowResponse(creditLines);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWRkLWdpZnQtY2FyZC10by1jYXJ0LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9jYXJ0cy93b3JrZmxvd3MvYWRkLWdpZnQtY2FyZC10by1jYXJ0LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUNBLDJEQUErRTtBQUMvRSxrRUFLMkM7QUFDM0MsMkVBTWlEO0FBQ2pELDBDQUE4QztBQVE5QyxzRkFBb0Y7QUFnQnBGOzs7Ozs7Ozs7Ozs7Ozs7OztHQWlCRztBQUNVLFFBQUEsMkJBQTJCLEdBQUcsSUFBQSwwQkFBVSxFQUNuRCw2QkFBNkIsRUFDN0IsS0FBSyxXQUNILEVBQ0Usa0JBQWtCLEVBQ2xCLFFBQVEsR0FDeUIsRUFDbkMsRUFBRSxTQUFTLEVBQUU7SUFFYixNQUFNLGlCQUFpQixHQUF1QyxFQUFFLENBQUM7SUFDakUsTUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDOUIsb0JBQVksQ0FBQyxZQUFZLENBQzFCLENBQUM7SUFFRixNQUFNLGVBQWUsR0FBRyxNQUFNLE1BQU0sQ0FBQyxvQkFBb0IsQ0FBQztRQUN4RCxVQUFVLEVBQUUsa0JBQWtCLENBQUMsRUFBRTtLQUNsQyxDQUFDLENBQUM7SUFFSCxpQkFBaUIsQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLEdBQUcsZUFBZSxDQUFDO0lBRW5ELE9BQU8sSUFBSSw0QkFBWSxDQUFDLGlCQUFpQixDQUFDLENBQUM7QUFDN0MsQ0FBQyxDQUNGLENBQUM7QUFnQkY7O0dBRUc7QUFDSCxNQUFNLG9CQUFvQixHQUFHLElBQUEsMEJBQVUsRUFDckMsb0JBQW9CLEVBQ3BCLEtBQUssV0FBVyxFQUNkLFFBQVEsRUFDUixLQUFLLEdBQzJCO0lBQ2hDLElBQUksQ0FBQyxRQUFRLEVBQUUsQ0FBQztRQUNkLE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLGNBQWMsS0FBSyxDQUFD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