"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const refresh_cart_gift_cards_1 = require("../carts/workflows/refresh-cart-gift-cards");
core_flows_1.refreshCartItemsWorkflow.hooks.beforeRefreshingPaymentCollection(async (data, stepContext) => {
    const { container, ...sharedContext } = stepContext;
    const transaction = await refresh_cart_gift_cards_1.refreshCartGiftCardsWorkflow.run({
        input: { cart_id: data.input.cart_id },
        container,
        context: { ...sharedContext },
    });
    const { result } = transaction;
    return new workflows_sdk_1.StepResponse(result, stepContext.transactionId);
}, async (transactionId, stepContext) => {
    if (!transactionId) {
        return;
    }
    const { container, ...sharedContext } = stepContext;
    await (0, refresh_cart_gift_cards_1.refreshCartGiftCardsWorkflow)(container).cancel({
        transactionId,
        container,
        context: { ...sharedContext },
    });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmVmb3JlLXBheW1lbnQtY29sbGVjdGlvbi1yZWZyZXNoLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9ob29rcy9iZWZvcmUtcGF5bWVudC1jb2xsZWN0aW9uLXJlZnJlc2gudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSxrRUFBNkU7QUFDN0UsMkVBQXVFO0FBQ3ZFLHdGQUEwRjtBQUV6RixxQ0FBd0IsQ0FBQyxLQUFhLENBQUMsaUNBQWlDLENBQ3ZFLEtBQUssRUFBRSxJQUFJLEVBQUUsV0FBVyxFQUFFLEVBQUU7SUFDMUIsTUFBTSxFQUFFLFNBQVMsRUFBRSxHQUFHLGFBQWEsRUFBRSxHQUFHLFdBQVcsQ0FBQztJQUVwRCxNQUFNLFdBQVcsR0FBRyxNQUFNLHNEQUE0QixDQUFDLEdBQUcsQ0FBQztRQUN6RCxLQUFLLEVBQUUsRUFBRSxPQUFPLEVBQUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxPQUFPLEVBQUU7UUFDdEMsU0FBUztRQUNULE9BQU8sRUFBRSxFQUFFLEdBQUcsYUFBYSxFQUFFO0tBQzlCLENBQUMsQ0FBQztJQUVILE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxXQUFXLENBQUM7SUFFL0IsT0FBTyxJQUFJLDRCQUFZLENBQUMsTUFBTSxFQUFFLFdBQVcsQ0FBQyxhQUFhLENBQUMsQ0FBQztBQUM3RCxDQUFDLEVBQ0QsS0FBSyxFQUFFLGFBQWEsRUFBRSxXQUFXLEVBQUUsRUFBRTtJQUNuQyxJQUFJLENBQUMsYUFBYSxFQUFFLENBQUM7UUFDbkIsT0FBTztJQUNULENBQUM7SUFFRCxNQUFNLEVBQUUsU0FBUyxFQUFFLEdBQUcsYUFBYSxFQUFFLEdBQUcsV0FBVyxDQUFDO0lBRXBELE1BQU0sSUFBQSxzREFBNEIsRUFBQyxTQUFTLENBQUMsQ0FBQyxNQUFNLENBQUM7UUFDbkQsYUFBYTtRQUNiLFNBQVM7UUFDVCxPQUFPLEVBQUUsRUFBRSxHQUFHLGFBQWEsRUFBRTtLQUM5QixDQUFDLENBQUM7QUFDTCxDQUFDLENBQ0YsQ0FBQyJ9