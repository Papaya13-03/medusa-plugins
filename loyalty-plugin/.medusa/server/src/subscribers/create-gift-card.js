"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.default = createGiftCardHandler;
const utils_1 = require("@zjedene-medusa/framework/utils");
const create_gift_cards_1 = require("../workflows/gift-cards/workflows/create-gift-cards");
async function createGiftCardHandler({ event: { data }, container, }) {
    const orderId = data.id;
    const query = container.resolve(utils_1.ContainerRegistrationKeys.QUERY);
    const { data: [order], } = await query.graph({
        entity: "order",
        filters: { id: orderId },
        fields: [
            "id",
            "currency_code",
            "items.id",
            "items.subtotal",
            "items.quantity",
            "items.*",
            "items.product.is_giftcard",
            "total",
            "subtotal",
            "tax_total",
        ],
    });
    const giftCardLineItems = order.items.filter((item) => !!item.product?.is_giftcard);
    if (giftCardLineItems.length === 0) {
        return;
    }
    for (const giftCardLineItem of giftCardLineItems) {
        // For each gift card line item quantity, create a gift card using for const giftCard of giftCardLineItem.quantity
        for (let i = 0; i < giftCardLineItem.quantity; i++) {
            const giftCardValue = giftCardLineItem.subtotal / giftCardLineItem.quantity;
            const { result: [giftCard], } = await create_gift_cards_1.createGiftCardsWorkflow.run({
                input: [
                    {
                        value: giftCardValue,
                        currency_code: order.currency_code,
                        line_item_id: giftCardLineItem.id,
                        reference: "order",
                        reference_id: order.id,
                        metadata: {},
                    },
                ],
                container,
            });
        }
    }
}
exports.config = {
    event: utils_1.OrderWorkflowEvents.PLACED,
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY3JlYXRlLWdpZnQtY2FyZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9zdWJzY3JpYmVycy9jcmVhdGUtZ2lmdC1jYXJkLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQVVBLHdDQXlEQztBQWpFRCwyREFHeUM7QUFHekMsMkZBQThGO0FBRS9FLEtBQUssVUFBVSxxQkFBcUIsQ0FBQyxFQUNsRCxLQUFLLEVBQUUsRUFBRSxJQUFJLEVBQUUsRUFDZixTQUFTLEdBQ3NCO0lBQy9CLE1BQU0sT0FBTyxHQUFHLElBQUksQ0FBQyxFQUFFLENBQUM7SUFDeEIsTUFBTSxLQUFLLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FBQyxpQ0FBeUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUVqRSxNQUFNLEVBQ0osSUFBSSxFQUFFLENBQUMsS0FBSyxDQUFDLEdBQ2QsR0FBRyxNQUFNLEtBQUssQ0FBQyxLQUFLLENBQUM7UUFDcEIsTUFBTSxFQUFFLE9BQU87UUFDZixPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsT0FBTyxFQUFFO1FBQ3hCLE1BQU0sRUFBRTtZQUNOLElBQUk7WUFDSixlQUFlO1lBQ2YsVUFBVTtZQUNWLGdCQUFnQjtZQUNoQixnQkFBZ0I7WUFDaEIsU0FBUztZQUNULDJCQUEyQjtZQUMzQixPQUFPO1lBQ1AsVUFBVTtZQUNWLFdBQVc7U0FDWjtLQUNGLENBQUMsQ0FBQztJQUVILE1BQU0saUJBQWlCLEdBQUksS0FBb0IsQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUMxRCxDQUFDLElBQUksRUFBRSxFQUFFLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxPQUFPLEVBQUUsV0FBVyxDQUN0QyxDQUFDO0lBRUYsSUFBSSxpQkFBaUIsQ0FBQyxNQUFNLEtBQUssQ0FBQyxFQUFFLENBQUM7UUFDbkMsT0FBTztJQUNULENBQUM7SUFFRCxLQUFLLE1BQU0sZ0JBQWdCLElBQUksaUJBQWlCLEVBQUUsQ0FBQztRQUNqRCxrSEFBa0g7UUFDbEgsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLGdCQUFnQixDQUFDLFFBQVEsRUFBRSxDQUFDLEVBQUUsRUFBRSxDQUFDO1lBQ25ELE1BQU0sYUFBYSxHQUNqQixnQkFBZ0IsQ0FBQyxRQUFRLEdBQUcsZ0JBQWdCLENBQUMsUUFBUSxDQUFDO1lBRXhELE1BQU0sRUFDSixNQUFNLEVBQUUsQ0FBQyxRQUFRLENBQUMsR0FDbkIsR0FBRyxNQUFNLDJDQUF1QixDQUFDLEdBQUcsQ0FBQztnQkFDcEMsS0FBSyxFQUFFO29CQUNMO3dCQUNFLEtBQUssRUFBRSxhQUFhO3dCQUNwQixhQUFhLEVBQUUsS0FBSyxDQUFDLGFBQWE7d0JBQ2xDLFlBQVksRUFBRSxnQkFBZ0IsQ0FBQyxFQUFFO3dCQUNqQyxTQUFTLEVBQUUsT0FBTzt3QkFDbEIsWUFBWSxFQUFFLEtBQUssQ0FBQyxFQUFFO3dCQUN0QixRQUFRLEVBQUUsRUFBRTtxQkFDYjtpQkFDRjtnQkFDRCxTQUFTO2FBQ1YsQ0FBQyxDQUFDO1FBQ0wsQ0FBQztJQUNILENBQUM7QUFDSCxDQUFDO0FBRVksUUFBQSxNQUFNLEdBQXFCO0lBQ3RDLEtBQUssRUFBRSwyQkFBbUIsQ0FBQyxNQUFNO0NBQ2xDLENBQUMifQ==