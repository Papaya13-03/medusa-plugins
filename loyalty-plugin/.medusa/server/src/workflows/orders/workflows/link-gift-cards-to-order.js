"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloneCartGiftCardsToOrderWorkflow = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
/**
 * This workflow clones gift cards from a cart to an order by creating links between
 * the order and the gift cards that were applied to the cart.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around linking gift cards to an order.
 *
 * @example
 * const { result } = await cloneCartGiftCardsToOrderWorkflow(container)
 *   .run({
 *     input: {
 *       order_id: "order_123",
 *       cart_id: "cart_123",
 *     },
 *   })
 *
 * @summary
 *
 * Clone gift card links from a cart to an order.
 */
exports.cloneCartGiftCardsToOrderWorkflow = (0, workflows_sdk_1.createWorkflow)("clone-cart-gift-cards-to-order", function (input) {
    const orderQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "order",
        filters: { id: input.order_id },
        fields: [
            "id",
            "currency_code",
            "total",
            "gift_cards.code",
            "customer_id",
        ],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-order-query" });
    const order = (0, workflows_sdk_1.transform)({ orderQuery }, ({ orderQuery }) => {
        return orderQuery.data[0];
    });
    const cartQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: ["id", "currency_code", "total", "gift_cards.id", "customer_id"],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-cart-query" });
    const cart = (0, workflows_sdk_1.transform)({ cartQuery }, ({ cartQuery }) => {
        return cartQuery.data[0];
    });
    const giftCardIds = (0, workflows_sdk_1.transform)({ cart }, ({ cart }) => {
        return cart.gift_cards.map((giftCard) => giftCard.id);
    });
    const giftCardsQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "gift_card",
        filters: { id: giftCardIds },
        fields: ["id", "code", "status", "customer_id", "currency_code"],
        options: { throwIfKeyNotFound: true },
    }).config({ name: "get-gift-card-query" });
    const giftCards = (0, workflows_sdk_1.transform)({ giftCardsQuery }, ({ giftCardsQuery }) => {
        return giftCardsQuery.data;
    });
    const linksToCreate = (0, workflows_sdk_1.transform)({ giftCards, order }, ({ giftCards, order }) => {
        const links = giftCards.map((giftCard) => ({
            [utils_1.Modules.ORDER]: { order_id: order.id },
            [types_1.PluginModule.LOYALTY]: { gift_card_id: giftCard.id },
        }));
        return links;
    });
    core_flows_1.createLinksWorkflow.runAsStep({ input: linksToCreate });
    return new workflows_sdk_1.WorkflowResponse(null);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibGluay1naWZ0LWNhcmRzLXRvLW9yZGVyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9vcmRlcnMvd29ya2Zsb3dzL2xpbmstZ2lmdC1jYXJkcy10by1vcmRlci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyREFBMEQ7QUFDMUQsa0VBRzJDO0FBQzNDLDJFQUlpRDtBQUNqRCwwQ0FBOEM7QUFnQjlDOzs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBbUJHO0FBQ1UsUUFBQSxpQ0FBaUMsR0FBRyxJQUFBLDhCQUFjLEVBQzdELGdDQUFnQyxFQUNoQyxVQUFVLEtBQTZDO0lBQ3JELE1BQU0sVUFBVSxHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDbkMsTUFBTSxFQUFFLE9BQU87UUFDZixPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLFFBQVEsRUFBRTtRQUMvQixNQUFNLEVBQUU7WUFDTixJQUFJO1lBQ0osZUFBZTtZQUNmLE9BQU87WUFDUCxpQkFBaUI7WUFDakIsYUFBYTtTQUNkO1FBQ0QsT0FBTyxFQUFFLEVBQUUsa0JBQWtCLEVBQUUsSUFBSSxFQUFFO0tBQ3RDLENBQUMsQ0FBQyxNQUFNLENBQUMsRUFBRSxJQUFJLEVBQUUsaUJBQWlCLEVBQUUsQ0FBQyxDQUFDO0lBRXZDLE1BQU0sS0FBSyxHQUFHLElBQUEseUJBQVMsRUFBQyxFQUFFLFVBQVUsRUFBRSxFQUFFLENBQUMsRUFBRSxVQUFVLEVBQUUsRUFBRSxFQUFFO1FBQ3pELE9BQU8sVUFBVSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUM1QixDQUFDLENBQUMsQ0FBQztJQUVILE1BQU0sU0FBUyxHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDbEMsTUFBTSxFQUFFLE1BQU07UUFDZCxPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLE9BQU8sRUFBRTtRQUM5QixNQUFNLEVBQUUsQ0FBQyxJQUFJLEVBQUUsZUFBZSxFQUFFLE9BQU8sRUFBRSxlQUFlLEVBQUUsYUFBYSxDQUFDO1FBQ3hFLE9BQU8sRUFBRSxFQUFFLGtCQUFrQixFQUFFLElBQUksRUFBRTtLQUN0QyxDQUFDLENBQUMsTUFBTSxDQUFDLEVBQUUsSUFBSSxFQUFFLGdCQUFnQixFQUFFLENBQUMsQ0FBQztJQUV0QyxNQUFNLElBQUksR0FBRyxJQUFBLHlCQUFTLEVBQUMsRUFBRSxTQUFTLEVBQUUsRUFBRSxDQUFDLEVBQUUsU0FBUyxFQUFFLEVBQUUsRUFBRTtRQUN0RCxPQUFPLFNBQVMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDM0IsQ0FBQyxDQUFDLENBQUM7SUFFSCxNQUFNLFdBQVcsR0FBRyxJQUFBLHlCQUFTLEVBQUMsRUFBRSxJQUFJLEVBQUUsRUFBRSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRTtRQUNuRCxPQUFPLElBQUksQ0FBQyxVQUFVLENBQUMsR0FBRyxDQUFDLENBQUMsUUFBUSxFQUFFLEVBQUUsQ0FBQyxRQUFRLENBQUMsRUFBRSxDQUFDLENBQUM7SUFDeEQsQ0FBQyxDQUFDLENBQUM7SUFFSCxNQUFNLGNBQWMsR0FBRyxJQUFBLDhCQUFpQixFQUFDO1FBQ3ZDLE1BQU0sRUFBRSxXQUFXO1FBQ25CLE9BQU8sRUFBRSxFQUFFLEVBQUUsRUFBRSxXQUFXLEVBQUU7UUFDNUIsTUFBTSxFQUFFLENBQUMsSUFBSSxFQUFFLE1BQU0sRUFBRSxRQUFRLEVBQUUsYUFBYSxFQUFFLGVBQWUsQ0FBQztRQUNoRSxPQUFPLEVBQUUsRUFBRSxrQkFBa0IsRUFBRSxJQUFJLEVBQUU7S0FDdEMsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxFQUFFLElBQUksRUFBRSxxQkFBcUIsRUFBRSxDQUFDLENBQUM7SUFFM0MsTUFBTSxTQUFTLEdBQUcsSUFBQSx5QkFBUyxFQUFDLEVBQUUsY0FBYyxFQUFFLEVBQUUsQ0FBQyxFQUFFLGNBQWMsRUFBRSxFQUFFLEVBQUU7UUFDckUsT0FBTyxjQUFjLENBQUMsSUFBSSxDQUFDO0lBQzdCLENBQUMsQ0FBQyxDQUFDO0lBRUgsTUFBTSxhQUFhLEdBQUcsSUFBQSx5QkFBUyxFQUM3QixFQUFFLFNBQVMsRUFBRSxLQUFLLEVBQUUsRUFDcEIsQ0FBQyxFQUFFLFNBQVMsRUFBRSxLQUFLLEVBQUUsRUFBRSxFQUFFO1FBQ3ZCLE1BQU0sS0FBSyxHQUFHLFNBQVMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxRQUFRLEVBQUUsRUFBRSxDQUFDLENBQUM7WUFDekMsQ0FBQyxlQUFPLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxRQUFRLEVBQUUsS0FBSyxDQUFDLEVBQUUsRUFBRTtZQUN2QyxDQUFDLG9CQUFZLENBQUMsT0FBTyxDQUFDLEVBQUUsRUFBRSxZQUFZLEVBQUUsUUFBUSxDQUFDLEVBQUUsRUFBRTtTQUN0RCxDQUFDLENBQUMsQ0FBQztRQUVKLE9BQU8sS0FBSyxDQUFDO0lBQ2YsQ0FBQyxDQUNGLENBQUM7SUFFRixnQ0FBbUIsQ0FBQyxTQUFTLENBQUMsRUFBRSxLQUFLLEVBQUUsYUFBYSxFQUFFLENBQUMsQ0FBQztJQUV4RCxPQUFPLElBQUksZ0NBQWdCLENBQUMsSUFBSSxDQUFDLENBQUM7QUFDcEMsQ0FBQyxDQUNGLENBQUMifQ==