"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const confirm_cart_credit_lines_1 = require("../carts/workflows/confirm-cart-credit-lines");
const refund_credit_lines_1 = require("../orders/workflows/refund-credit-lines");
core_flows_1.createOrderCreditLinesWorkflow.hooks.creditLinesCreated(async (data, stepContext) => {
    const { container, ...sharedContext } = stepContext;
    const { credit_lines: createdCreditLines } = data;
    const transaction = await refund_credit_lines_1.refundCreditLinesWorkflow.run({
        input: {
            order_id: data.order_id,
            credit_lines: createdCreditLines,
        },
        container,
        context: { ...sharedContext },
        throwOnError: true,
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWZ0ZXItb3JkZXItY3JlZGl0LWxpbmVzLWNyZWF0ZWQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2hvb2tzL2FmdGVyLW9yZGVyLWNyZWRpdC1saW5lcy1jcmVhdGVkLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsMkVBQXVFO0FBQ3ZFLGtFQUFtRjtBQUNuRiw0RkFBOEY7QUFDOUYsaUZBQW9GO0FBRW5GLDJDQUE4QixDQUFDLEtBQWEsQ0FBQyxrQkFBa0IsQ0FDOUQsS0FBSyxFQUFFLElBQUksRUFBRSxXQUFXLEVBQUUsRUFBRTtJQUMxQixNQUFNLEVBQUUsU0FBUyxFQUFFLEdBQUcsYUFBYSxFQUFFLEdBQUcsV0FBVyxDQUFDO0lBQ3BELE1BQU0sRUFBRSxZQUFZLEVBQUUsa0JBQWtCLEVBQUUsR0FBRyxJQUFJLENBQUM7SUFFbEQsTUFBTSxXQUFXLEdBQUcsTUFBTSwrQ0FBeUIsQ0FBQyxHQUFHLENBQUM7UUFDdEQsS0FBSyxFQUFFO1lBQ0wsUUFBUSxFQUFFLElBQUksQ0FBQyxRQUFRO1lBQ3ZCLFlBQVksRUFBRSxrQkFBa0I7U0FDakM7UUFDRCxTQUFTO1FBQ1QsT0FBTyxFQUFFLEVBQUUsR0FBRyxhQUFhLEVBQUU7UUFDN0IsWUFBWSxFQUFFLElBQUk7S0FDbkIsQ0FBQyxDQUFDO0lBRUgsTUFBTSxFQUFFLE1BQU0sRUFBRSxHQUFHLFdBQVcsQ0FBQztJQUUvQixPQUFPLElBQUksNEJBQVksQ0FBQyxNQUFNLEVBQUUsV0FBVyxDQUFDLGFBQWEsQ0FBQyxDQUFDO0FBQzdELENBQUMsRUFDRCxLQUFLLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxFQUFFO0lBQ25DLElBQUksQ0FBQyxhQUFhLEVBQUUsQ0FBQztRQUNuQixPQUFPO0lBQ1QsQ0FBQztJQUVELE1BQU0sRUFBRSxTQUFTLEVBQUUsR0FBRyxhQUFhLEVBQUUsR0FBRyxXQUFXLENBQUM7SUFFcEQsTUFBTSxJQUFBLDBEQUE4QixFQUFDLFNBQVMsQ0FBQyxDQUFDLE1BQU0sQ0FBQztRQUNyRCxhQUFhO1FBQ2IsU0FBUztRQUNULE9BQU8sRUFBRSxFQUFFLEdBQUcsYUFBYSxFQUFFO0tBQzlCLENBQUMsQ0FBQztBQUNMLENBQUMsQ0FDRixDQUFDIn0=