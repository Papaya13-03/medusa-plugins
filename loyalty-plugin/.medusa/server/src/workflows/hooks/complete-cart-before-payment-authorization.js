"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const confirm_cart_credit_lines_1 = require("../carts/workflows/confirm-cart-credit-lines");
core_flows_1.completeCartWorkflow.hooks.beforePaymentAuthorization(async (data, stepContext) => {
    const { container, ...sharedContext } = stepContext;
    const { input: { id: cart_id }, } = data;
    const transaction = await confirm_cart_credit_lines_1.confirmCartCreditLinesWorkflow.run({
        input: { cart_id },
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29tcGxldGUtY2FydC1iZWZvcmUtcGF5bWVudC1hdXRob3JpemF0aW9uLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL3dvcmtmbG93cy9ob29rcy9jb21wbGV0ZS1jYXJ0LWJlZm9yZS1wYXltZW50LWF1dGhvcml6YXRpb24udHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFBQSwyRUFBc0U7QUFDdEUsa0VBQXdFO0FBQ3hFLDRGQUVDO0FBQUMsaUNBQW9CLENBQUMsS0FBYSxDQUFDLDBCQUEwQixDQUM3RCxLQUFLLEVBQUUsSUFBSSxFQUFFLFdBQVcsRUFBRSxFQUFFO0lBQzFCLE1BQU0sRUFBRSxTQUFTLEVBQUUsR0FBRyxhQUFhLEVBQUUsR0FBRyxXQUFXLENBQUE7SUFDbkQsTUFBTSxFQUNKLEtBQUssRUFBRSxFQUFFLEVBQUUsRUFBRSxPQUFPLEVBQUUsR0FDdkIsR0FBRyxJQUFpQyxDQUFBO0lBRXJDLE1BQU0sV0FBVyxHQUFHLE1BQU0sMERBQThCLENBQUMsR0FBRyxDQUFDO1FBQzNELEtBQUssRUFBRSxFQUFFLE9BQU8sRUFBRTtRQUNsQixTQUFTO1FBQ1QsT0FBTyxFQUFFLEVBQUUsR0FBRyxhQUFhLEVBQUUsb0JBQW9CLEVBQUUsSUFBSSxFQUFFO0tBQzFELENBQUMsQ0FBQTtJQUVGLE1BQU0sRUFBRSxNQUFNLEVBQUUsR0FBRyxXQUFXLENBQUE7SUFFOUIsT0FBTyxJQUFJLDRCQUFZLENBQUMsTUFBTSxFQUFFLFdBQVcsQ0FBQyxhQUFhLENBQUMsQ0FBQTtBQUM1RCxDQUFDLEVBQ0QsS0FBSyxFQUFFLGFBQWEsRUFBRSxXQUFXLEVBQUUsRUFBRTtJQUNuQyxJQUFJLENBQUMsYUFBYSxFQUFFLENBQUM7UUFDbkIsT0FBTTtJQUNSLENBQUM7SUFFRCxNQUFNLEVBQUUsU0FBUyxFQUFFLEdBQUcsYUFBYSxFQUFFLEdBQUcsV0FBVyxDQUFBO0lBRW5ELE1BQU0sSUFBQSwwREFBOEIsRUFBQyxTQUFTLENBQUMsQ0FBQyxNQUFNLENBQUM7UUFDckQsYUFBYTtRQUNiLFNBQVM7UUFDVCxPQUFPLEVBQUUsRUFBRSxHQUFHLGFBQWEsRUFBRTtLQUM5QixDQUFDLENBQUE7QUFDSixDQUFDLENBQ0YsQ0FBQSJ9