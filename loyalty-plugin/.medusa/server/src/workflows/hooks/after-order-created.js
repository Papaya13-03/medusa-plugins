"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const confirm_cart_credit_lines_1 = require("../carts/workflows/confirm-cart-credit-lines");
const link_gift_cards_to_order_1 = require("../orders/workflows/link-gift-cards-to-order");
core_flows_1.completeCartWorkflow.hooks.orderCreated(async (data, stepContext) => {
    const { container, ...sharedContext } = stepContext;
    const { order_id, cart_id } = data;
    const transaction = await link_gift_cards_to_order_1.cloneCartGiftCardsToOrderWorkflow.run({
        input: {
            order_id: order_id,
            cart_id: cart_id,
        },
        container,
        context: { ...sharedContext, preventReleaseEvents: true },
    });
    const { result } = transaction;
    return new workflows_sdk_1.StepResponse(result, stepContext.transactionId);
}, async (transactionId, stepContext) => {
    if (!transactionId) {
        return;
    }
    const { container, ...sharedContext } = stepContext;
    await (0, confirm_cart_credit_lines_1.confirmCartCreditLinesWorkflow)(container).cancel({
        transactionId,
        container,
        context: { ...sharedContext },
    });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWZ0ZXItb3JkZXItY3JlYXRlZC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3MvaG9va3MvYWZ0ZXItb3JkZXItY3JlYXRlZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUFBLDJFQUFzRTtBQUN0RSxrRUFBd0U7QUFDeEUsNEZBQTZGO0FBQzdGLDJGQUNDO0FBQUMsaUNBQW9CLENBQUMsS0FBYSxDQUFDLFlBQVksQ0FDL0MsS0FBSyxFQUFFLElBQTJDLEVBQUUsV0FBVyxFQUFFLEVBQUU7SUFDakUsTUFBTSxFQUFFLFNBQVMsRUFBRSxHQUFHLGFBQWEsRUFBRSxHQUFHLFdBQVcsQ0FBQTtJQUNuRCxNQUFNLEVBQUUsUUFBUSxFQUFFLE9BQU8sRUFBRSxHQUFHLElBQUksQ0FBQTtJQUVsQyxNQUFNLFdBQVcsR0FBRyxNQUFNLDREQUFpQyxDQUFDLEdBQUcsQ0FBQztRQUM5RCxLQUFLLEVBQUU7WUFDTCxRQUFRLEVBQUUsUUFBUTtZQUNsQixPQUFPLEVBQUUsT0FBTztTQUNqQjtRQUNELFNBQVM7UUFDVCxPQUFPLEVBQUUsRUFBRSxHQUFHLGFBQWEsRUFBRSxvQkFBb0IsRUFBRSxJQUFJLEVBQUU7S0FDMUQsQ0FBQyxDQUFBO0lBRUYsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLFdBQVcsQ0FBQTtJQUU5QixPQUFPLElBQUksNEJBQVksQ0FBQyxNQUFNLEVBQUUsV0FBVyxDQUFDLGFBQWEsQ0FBQyxDQUFBO0FBQzVELENBQUMsRUFDRCxLQUFLLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxFQUFFO0lBQ25DLElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQztRQUNuQixPQUFNO0lBQ1IsQ0FBQztJQUVELE1BQU0sRUFBRSxTQUFTLEVBQUUsR0FBRyxhQUFhLEVBQUUsR0FBRyxXQUFXLENBQUE7SUFFbkQsTUFBTSxJQUFBLDBEQUE4QixFQUFDLFNBQVMsQ0FBQyxDQUFDLE1BQU0sQ0FBQztRQUNyRCxhQUFhO1FBQ2IsU0FBUztRQUNULE9BQU8sRUFBRSxFQUFFLEdBQUcsYUFBYSxFQUFFO0tBQzlCLENBQUMsQ0FBQTtBQUNKLENBQUMsQ0FDRixDQUFBIn0=