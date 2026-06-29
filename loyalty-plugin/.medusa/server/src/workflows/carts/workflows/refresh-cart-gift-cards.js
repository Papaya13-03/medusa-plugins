"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshCartGiftCardsWorkflow = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
const retrieve_gift_card_balance_1 = require("../../gift-cards/steps/retrieve-gift-card-balance");
const validate_gift_card_balances_1 = require("../steps/validate-gift-card-balances");
/**
 * This workflow refreshes the gift card credit lines on a cart. It removes existing
 * gift card credit lines and recreates them based on current gift card balances,
 * accounting for any changes to the cart total or gift card balances.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around refreshing cart gift cards.
 *
 * @example
 * const { result } = await refreshCartGiftCardsWorkflow(container)
 *   .run({
 *     input: {
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Refresh gift card credit lines on a cart.
 */
exports.refreshCartGiftCardsWorkflow = (0, workflows_sdk_1.createWorkflow)("refresh-cart-gift-card", function (input) {
    const existingCardQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: [
            "id",
            "currency_code",
            "total",
            "gift_cards.code",
            "credit_lines.id",
            "credit_lines.reference",
            "credit_lines.reference_id",
        ],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-existing-cart-query" });
    const existingCart = (0, workflows_sdk_1.transform)({ existingCardQuery }, ({ existingCardQuery }) => {
        return existingCardQuery.data[0];
    });
    const toDismiss = (0, workflows_sdk_1.transform)({ existingCart }, ({ existingCart }) => {
        const giftCardCreditLines = existingCart.credit_lines.filter((creditLine) => creditLine.reference === "gift-card");
        return {
            creditLineIds: giftCardCreditLines.map((cl) => cl.id),
            giftCardIds: giftCardCreditLines.map((cl) => cl.reference_id),
        };
    });
    core_flows_1.deleteCartCreditLinesWorkflow.runAsStep({
        input: {
            id: toDismiss.creditLineIds,
        },
    });
    const linksToDismiss = (0, workflows_sdk_1.transform)({ toDismiss, existingCart }, ({ toDismiss, existingCart }) => {
        const links = toDismiss.giftCardIds.map((giftCardId) => ({
            [utils_1.Modules.CART]: { cart_id: existingCart.id },
            [types_1.PluginModule.LOYALTY]: { gift_card_id: giftCardId },
        }));
        return links;
    });
    core_flows_1.dismissLinksWorkflow.runAsStep({ input: linksToDismiss });
    const giftCardCodes = (0, workflows_sdk_1.transform)({ existingCart }, ({ existingCart }) => {
        return existingCart.gift_cards.map((gc) => gc.code);
    });
    const giftCardQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        filters: { code: giftCardCodes },
        fields: ["id", "code", "status", "currency_code"],
    }).config({ name: "get-gift-card-query" });
    const giftCards = (0, workflows_sdk_1.transform)({ giftCardQuery }, ({ giftCardQuery }) => {
        return giftCardQuery.data;
    });
    const giftCardsIds = (0, workflows_sdk_1.transform)({ giftCards }, ({ giftCards }) => {
        return giftCards.map((gc) => gc.id);
    });
    const giftCardStoreCreditAccountQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card_store_credit_account",
        filters: {
            gift_card_id: giftCardsIds,
        },
        fields: ["id", "store_credit_account_id", "gift_card_id"],
    }).config({ name: "get-gift-card-store-credit-account-query" });
    const { giftCardStoreCreditAccountMap } = (0, workflows_sdk_1.transform)({ giftCardStoreCreditAccountQuery }, ({ giftCardStoreCreditAccountQuery }) => {
        const giftCardStoreCreditAccountMap = {};
        for (const gcsa of giftCardStoreCreditAccountQuery.data) {
            giftCardStoreCreditAccountMap[gcsa.gift_card_id] =
                gcsa.store_credit_account_id;
        }
        return {
            giftCardStoreCreditAccountMap,
        };
    });
    const giftCardsBalanceMap = (0, retrieve_gift_card_balance_1.retrieveGiftCardsBalanceStep)({
        giftCards,
        giftCardStoreCreditAccountMap,
    });
    (0, validate_gift_card_balances_1.validateGiftCardBalancesStep)({
        giftCards,
        giftCardsBalanceMap,
    });
    const updatedCardQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: [
            "id",
            "currency_code",
            "total",
            "gift_cards.code",
            "customer_id",
        ],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-cart-query" });
    const cart = (0, workflows_sdk_1.transform)({ updatedCardQuery }, ({ updatedCardQuery }) => {
        return updatedCardQuery.data[0];
    });
    const creditLinesToCreate = (0, workflows_sdk_1.transform)({ giftCardsBalanceMap, giftCards, cart }, ({ giftCardsBalanceMap, giftCards, cart }) => {
        let tempCartTotal = utils_1.MathBN.convert(cart.total);
        const creditLinesData = [];
        for (const giftCard of giftCards) {
            const stats = giftCardsBalanceMap[giftCard.code];
            const amount = utils_1.MathBN.min(stats.balance, tempCartTotal);
            if (amount.gt(0)) {
                creditLinesData.push({
                    cart_id: cart.id,
                    amount: amount.toNumber(),
                    reference: "gift-card",
                    reference_id: giftCard.id,
                    metadata: {},
                });
                tempCartTotal = tempCartTotal.minus(amount);
            }
        }
        return creditLinesData;
    });
    const creditLines = core_flows_1.createCartCreditLinesWorkflow.runAsStep({
        input: creditLinesToCreate,
    });
    const linksToCreate = (0, workflows_sdk_1.transform)({ giftCards, cart }, ({ giftCards, cart }) => {
        const links = giftCards.map((giftCard) => ({
            [utils_1.Modules.CART]: { cart_id: cart.id },
            [types_1.PluginModule.LOYALTY]: { gift_card_id: giftCard.id },
        }));
        return links;
    });
    core_flows_1.createLinksWorkflow.runAsStep({ input: linksToCreate });
    return new workflows_sdk_1.WorkflowResponse(creditLines);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVmcmVzaC1jYXJ0LWdpZnQtY2FyZHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2NhcnRzL3dvcmtmbG93cy9yZWZyZXNoLWNhcnQtZ2lmdC1jYXJkcy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFDQSwyREFBa0U7QUFDbEUsa0VBTTJDO0FBQzNDLDJFQUlpRDtBQUNqRCwwQ0FBOEM7QUFDOUMsa0dBQWlHO0FBQ2pHLHNGQUFvRjtBQVlwRjs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQW1CRztBQUNVLFFBQUEsNEJBQTRCLEdBQUcsSUFBQSw4QkFBYyxFQUN4RCx3QkFBd0IsRUFDeEIsVUFBVSxLQUF3QztJQUNoRCxNQUFNLGlCQUFpQixHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDMUMsTUFBTSxFQUFFLE1BQU07UUFDZCxPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLE9BQU8sRUFBRTtRQUM5QixNQUFNLEVBQUU7WUFDTixJQUFJO1lBQ0osZUFBZTtZQUNmLE9BQU87WUFDUCxpQkFBaUI7WUFDakIsaUJBQWlCO1lBQ2pCLHdCQUF3QjtZQUN4QiwyQkFBMkI7U0FDNUI7UUFDRCxPQUFPLEVBQUUsRUFBRSxrQkFBa0IsRUFBRSxJQUFJLEVBQUU7S0FDdEMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxFQUFFLElBQUksRUFBRSx5QkFBeUIsRUFBRSxDQUFDLENBQUM7SUFFL0MsTUFBTSxZQUFZLEdBQUcsSUFBQSx5QkFBUyxFQUM1QixFQUFFLGlCQUFpQixFQUFFLEVBQ3JCLENBQUMsRUFBRSxpQkFBaUIsRUFBRSxFQUFFLEVBQUU7UUFDeEIsT0FBTyxpQkFBaUIsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDbkMsQ0FBQyxDQUNGLENBQUM7SUFFRixNQUFNLFNBQVMsR0FBRyxJQUFBLHlCQUFTLEVBQUMsRUFBRSxZQUFZLEVBQUUsRUFBRSxDQUFDLEVBQUUsWUFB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