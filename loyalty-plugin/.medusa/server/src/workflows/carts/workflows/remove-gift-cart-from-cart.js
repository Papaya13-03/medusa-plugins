"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeGiftCardFromCartWorkflow = exports.validateGiftCardStep = exports.validateGiftCardInCartStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
/**
 * This step validates that a gift card is present in a cart. It throws an error
 * if the gift card is not found in the cart's gift cards.
 *
 * @example
 * const data = validateGiftCardInCartStep({
 *   cart: {
 *     id: "cart_123",
 *     gift_cards: [
 *       {
 *         id: "gc_123",
 *         code: "GC-XXXX",
 *         // other gift card properties...
 *       }
 *     ],
 *     // other cart properties...
 *   },
 *   giftCard: { code: "GC-XXXX" },
 * })
 */
exports.validateGiftCardInCartStep = (0, workflows_sdk_1.createStep)("validate-gift-card-in-cart", async function ({ cart, giftCard, }) {
    const cartGiftCard = cart.gift_cards.find((gc) => gc.code.includes(giftCard.code));
    if (!(0, utils_1.isPresent)(cartGiftCard)) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${giftCard.code}) not found in cart`);
    }
});
/**
 * This step validates that a gift card code exists in the cart and that the gift card
 * itself exists. It throws an error if the gift card code is not in the cart or if
 * the gift card record is not found.
 *
 * @example
 * const data = validateGiftCardStep({
 *   cart: { ...cart, gift_cards: [{ code: "GC-XXXX" }] },
 *   giftCard: { code: "GC-XXXX" },
 *   input: { code: "GC-XXXX" },
 * })
 */
exports.validateGiftCardStep = (0, workflows_sdk_1.createStep)("validate-gift-card", async function ({ cart, giftCard, input, }) {
    const cartGiftCards = cart.gift_cards || [];
    if (!cartGiftCards.find((gc) => gc.code === input.code)) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${input.code}) not found in cart`);
    }
    if (!giftCard) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Gift card (${input.code}) not found`);
    }
});
/**
 * This workflow removes a gift card from a cart by deleting its associated credit
 * lines, dismissing the links between the cart and the gift card, and refreshing
 * the cart items.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around removing gift cards from carts.
 *
 * @example
 * await removeGiftCardFromCartWorkflow(container)
 *   .run({
 *     input: {
 *       code: "GC-XXXX-XXXX",
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Remove a gift card from a cart.
 */
exports.removeGiftCardFromCartWorkflow = (0, workflows_sdk_1.createWorkflow)("remove-gift-card-from-cart", function (input) {
    const cartQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: [
            "id",
            "credit_lines.id",
            "credit_lines.reference",
            "credit_lines.reference_id",
            "gift_cards.id",
            "gift_cards.code",
        ],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-cart-query" });
    const cart = (0, workflows_sdk_1.transform)({ cartQuery }, ({ cartQuery }) => {
        return cartQuery.data[0];
    });
    const giftCardQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        filters: { code: input.code },
        fields: ["id", "code"],
    }).config({ name: "get-gift-card-query" });
    const giftCard = (0, workflows_sdk_1.transform)({ giftCardQuery }, ({ giftCardQuery }) => {
        return giftCardQuery.data[0];
    });
    (0, exports.validateGiftCardStep)({ cart, giftCard, input });
    (0, exports.validateGiftCardInCartStep)({ cart, giftCard });
    const creditLineIds = (0, workflows_sdk_1.transform)({ cart, giftCard }, ({ cart, giftCard }) => {
        return cart.credit_lines
            .filter((creditLine) => creditLine.reference === "gift-card" &&
            creditLine.reference_id === giftCard.id)
            .map((creditLine) => creditLine.id);
    });
    core_flows_1.deleteCartCreditLinesWorkflow.runAsStep({
        input: { id: creditLineIds },
    });
    core_flows_1.dismissLinksWorkflow.runAsStep({
        input: [
            {
                [utils_1.Modules.CART]: { cart_id: cart.id },
                [types_1.PluginModule.LOYALTY]: { gift_card_id: giftCard.id },
            },
        ],
    });
    core_flows_1.refreshCartItemsWorkflow.runAsStep({
        input: { cart_id: input.cart_id },
    });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVtb3ZlLWdpZnQtY2FydC1mcm9tLWNhcnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2NhcnRzL3dvcmtmbG93cy9yZW1vdmUtZ2lmdC1jYXJ0LWZyb20tY2FydC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyREFBa0Y7QUFDbEYsa0VBSzJDO0FBQzNDLDJFQUFnRztBQUNoRywwQ0FBOEM7QUFrQjlDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBbUJHO0FBQ1UsUUFBQSwwQkFBMEIsR0FBRyxJQUFBLDBCQUFVLEVBQ2xELDRCQUE0QixFQUM1QixLQUFLLFdBQVcsRUFDZCxJQUFJLEVBQ0osUUFBUSxHQUN3QjtJQUNoQyxNQUFNLFlBQVksR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDLEVBQUUsRUFBRSxFQUFFLENBQy9DLEVBQUUsQ0FBQyxJQUFJLENBQUMsUUFBUSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsQ0FDaEMsQ0FBQztJQUVGLElBQUksQ0FBQyxJQUFBLGlCQUFTLEVBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQztRQUM3QixNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5QixjQUFjLFFBQVEsQ0FBQyxJQUFJLHFCQUFxQixDQUNqRCxDQUFDO0lBQ0osQ0FBQztBQUNILENBQUMsQ0FDRixDQUFDO0FBb0JGOzs7Ozs7Ozs7OztHQVdHO0FBQ1UsUUFBQSxvQkFBb0IsR0FBRyxJQUFBLDBCQUFVLEVBQzVDLG9CQUFvQixFQUNwQixLQUFLLFdBQVcsRUFDZCxJQUFJLEVBQ0osUUFBUSxFQUNSLEtBQUssR0FDcUI7SUFDMUIsTUFBTSxhQUFhLEdBQUcsSUFBSSxDQUFDLFVBQVUsSUFBSSxFQUFFLENBQUM7SUFFNUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsQ0FBQyxFQUFFLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQyxJQUFJLEtBQUssS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUM7UUFDeEQsTUFBTSxJQUFJLG1CQUFXLENBQ25CLG1CQUFXLENBQUMsS0FBSyxDQUFDLFlBQVksRUFDOUIsY0FBYyxLQUFLLENBQUMsSUFBSSxxQkFBcUIsQ0FDOUMsQ0FBQztJQUNKLENBQUM7SUFFRCxJQUFJLENBQUMsUUFBUSxFQUFFLENBQUM7UUFDZCxNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5QixjQUFjLEtBQUssQ0FBQyxJQUFJLGFBQWEsQ0FDdEMsQ0FBQztJQUNKLENBQUM7QUFDSCxDQUFDLENBQ0YsQ0FBQztBQWdCRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0FvQkc7QUFDVSxRQUFBLDhCQUE4QixHQUFHLElBQUEsOEJBQWMsRUFDMUQsNEJBQTRCLEVBQzVCLFVBQVUsS0FBMEM7SUFDbEQsTUFBTSxTQUFTLEdBQUcsSUFBQSw4QkFBaUIsRUFBQztRQUNsQyxNQUFNLEVBQUUsTUFBTTtRQUNkLE9BQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxLQUFLLENBQUMsT0FBTyxFQUFFO1FBQzlCLE1BQU0sRUFBRTtZQUNOLElBQUk7WUFDSixpQkFBaUI7WUFDakIsd0JBQXdCO1lBQ3hCLDJCQUEyQjtZQUMzQixlQUFlO1lBQ2YsaUJBQWlCO1NBQ2xCO1FBQ0QsT0FBTyxFQUFFLEVBQUUsa0JBQWtCLEVBQUUsSUFBSSxFQUFFO0tBQ3RDLENBQUMsQ0FBQyxNQUFNLENBQUMsRUFBRSxJQUFJLEVBQUUsZ0JBQWdCLEVBQUUsQ0FBQyxDQUFDO0lBRXRDLE1BQU0sSUFBSSxHQUFHLElBQUEseUJBQVMsRUFBQyxFQUFFLFNBQVMsRUFBRSxFQUFFLENBQUMsRUFBRSxTQUFTLEVBQUUsRUFBRSxFQUFFO1FBQ3RELE9BQU8sU0FBUyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUMzQixDQUFDLENBQUMsQ0FBQztJQUVILE1BQU0sYUFBYSxHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDdEMsTUFBTSxFQUFFLFdBQVc7UUFDbkIsT0FBTyxFQUFFLEVBQUUsSUFBSSxFQUFFLEtBQUssQ0FBQyxJQUFJLEVBQUU7UUFDN0IsTUFBTSxFQUFFLENBQUMsSUFBSSxFQUFFLE1BQU0sQ0FBQztLQUN2QixDQUFDLENBQUMsTUFBTSxDQUFDLEVBQUUsSUFBSSxFQUFFLHFCQUFxQixFQUFFLENBQUMsQ0FBQztJQUUzQyxNQUFNLFFBQVEsR0FBRyxJQUFBLHlCQUFTLEVBQUMsRUFBRSxhQUFhLEVBQUUsRUFBRSxDQUFDLEVBQUUsYUFBYSxFQUFFLEVBQUUsRUFBRTtRQUNsRSxPQUFPLGFBQWEsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDL0IsQ0FBQyxDQUFDLENBQUM7SUFFSCxJQUFBLDRCQUFvQixFQUFDLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxLQUFLLEVBQUUsQ0FBQyxDQUFDO0lBQ2hELElBQUEsa0NBQTBCLEVBQUMsRUFBRSxJQUFJLEVBQUUsUUFBUSxFQUFFLENBQUMsQ0FBQztJQUUvQyxNQUFNLGFBQWEsR0FBRyxJQUFBLHlCQUFTLEVBQzdCLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxFQUNsQixDQUFDLEVBQUUsSUFBSSxFQUFFLFFBQVEsRUFBRSxFQUFFLEVBQUU7UUFDckIsT0FBTyxJQUFJLENBQUMsWUFBWTthQUNyQixNQUFNLENBQ0wsQ0FBQyxVQUFVLEVBQUUsRUFBRSxDQUNiLFVBQVUsQ0FBQyxTQUFTLEtBQUssV0FBVztZQUNwQyxVQUFVLENBQUMsWUFBWSxLQUFLLFFBQVEsQ0FBQyxFQUFFLENBQzFDO2FBQ0EsR0FBRyxDQUFDLENBQUMsVUFBVSxFQUFFLEVBQUUsQ0FBQyxVQUFVLENBQUMsRUFBRSxDQUFDLENBQUM7SUFDeEMsQ0FBQyxDQUNGLENBQUM7SUFFRiwwQ0FBNkIsQ0FBQyxTQUFTLENBQUM7UUFDdEMsS0FBSyxFQUFFLEVBQUUsRUFBRSxFQUFFLGFBQWEsRUFBRTtLQUM3QixDQUFDLENBQUM7SUFFSCxpQ0FBb0IsQ0FBQyxTQUFTLENBQUM7UUFDN0IsS0FBSyxFQUFFO1lBQ0w7Z0JBQ0UsQ0FBQyxlQUFPLENBQUMsSUFBSSxDQUFDLEVBQUUsRUFBRSxPQUFPLEVBQUUsSUFBSSxDQUFDLEVBQUUsRUFBRTtnQkFDcEMsQ0FBQyxvQkFBWSxDQUFDLE9BQU8sQ0FBQyxFQUFFLEVBQUUsWUFBWSxFQUFFLFFBQVEsQ0FBQyxFQUFFLEVBQUU7YUFDdEQ7U0FDRjtLQUNGLENBQUMsQ0FBQztJQUVILHFDQUF3QixDQUFDLFNBQVMsQ0FBQztRQUNqQyxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsS0FBSyxDQUFDLE9BQU8sRUFBRTtLQUNsQyxDQUFDLENBQUM7QUFDTCxDQUFDLENBQ0YsQ0FBQyJ9