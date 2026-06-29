"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refundCreditLinesWorkflow = exports.creditAccountTransactionsStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const types_1 = require("../../../types");
const credit_accounts_1 = require("../../store-credit/workflows/credit-accounts");
const validateCustomerStep = (0, workflows_sdk_1.createStep)("validate-customer", async function ({ customer, negativeCreditLines, }) {
    // throw only if the customer is a guest and negative credit lines which would result in crediting a store account
    if (!customer.has_account && negativeCreditLines.length > 0) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Store credit refunds can only be issued to registered customers");
    }
    return new workflows_sdk_1.StepResponse(void 0);
});
/**
 * This step prepares credit transactions for refunding negative order credit lines
 * to a customer's store credit account. If the customer does not have a store credit
 * account in the order's currency, one is created. Returns an array of credit transactions.
 *
 * @example
 * const data = creditAccountTransactionsStep({
 *   order: {
 *     customer_id: "cust_123",
 *     currency_code: "usd",
 *     // other order properties...
 *   },
 *   storeCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 *   creditLines: [
 *     {
 *       id: "cl_123",
 *       order_id: "order_123",
 *       amount: -50,
 *       // other credit line properties...
 *     }
 *   ],
 * })
 */
exports.creditAccountTransactionsStep = (0, workflows_sdk_1.createStep)("credit-account-transactions", async function ({ storeCreditAccount, order, creditLines, }, { container }) {
    const module = container.resolve(types_1.PluginModule.STORE_CREDIT);
    const negativeCreditLines = creditLines.filter((creditLine) => utils_1.MathBN.convert(creditLine.amount).lt(0));
    let totalCreditAmount = negativeCreditLines.reduce((acc, creditLine) => utils_1.MathBN.add(acc, utils_1.MathBN.convert(creditLine.amount).multipliedBy(-1)), utils_1.MathBN.convert(0));
    if (!storeCreditAccount) {
        storeCreditAccount = await module.createStoreCreditAccounts({
            customer_id: order.customer_id,
            currency_code: order.currency_code,
        });
    }
    const creditTransaction = {
        account_id: storeCreditAccount.id,
        amount: totalCreditAmount,
        reference: "order",
        reference_id: order.id,
        note: "Store credit refund",
    };
    return new workflows_sdk_1.StepResponse([creditTransaction]);
});
/**
 * This workflow refunds negative order credit lines by crediting the customer's
 * store credit account. Guest customers cannot receive store credit refunds — only
 * registered customers are eligible.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around refunding order credit lines.
 *
 * @example
 * await refundCreditLinesWorkflow(container)
 *   .run({
 *     input: {
 *       order_id: "order_123",
 *       credit_lines: [...],
 *     },
 *   })
 *
 * @summary
 *
 * Refund negative order credit lines to a customer's store credit account.
 */
exports.refundCreditLinesWorkflow = (0, workflows_sdk_1.createWorkflow)("refund-credit-lines", function (input) {
    const orderQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "order",
        filters: { id: input.order_id },
        fields: ["id", "customer.*", "customer_id", "currency_code"],
    }).config({ name: "get-cart-query" });
    const order = (0, workflows_sdk_1.transform)({ orderQuery }, ({ orderQuery }) => {
        return orderQuery.data[0];
    });
    const customerQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "customer",
        filters: { id: order.customer_id },
        fields: ["id", "email", "has_account"],
        options: {
            throwIfKeyNotFound: true,
        },
    }).config({ name: "get-customer-query" });
    const customer = (0, workflows_sdk_1.transform)({ customerQuery }, ({ customerQuery }) => {
        return customerQuery.data[0];
    });
    const negativeCreditLines = (0, workflows_sdk_1.transform)({ input }, ({ input }) => {
        return (input.credit_lines ?? []).filter((creditLine) => utils_1.MathBN.convert(creditLine.amount).lt(0));
    });
    validateCustomerStep({ customer, negativeCreditLines });
    const storeCreditAccountsQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        filters: {
            customer_id: customer.id,
            currency_code: order.currency_code,
        },
        fields: ["id", "customer_id", "balance", "credits", "debits"],
    }).config({ name: "get-store-credit-accounts-query" });
    const storeCreditAccount = (0, workflows_sdk_1.transform)({ storeCreditAccountsQuery }, ({ storeCreditAccountsQuery }) => {
        return storeCreditAccountsQuery.data[0];
    });
    (0, workflows_sdk_1.when)({ negativeCreditLines }, ({ negativeCreditLines }) => {
        return negativeCreditLines.length > 0;
    }).then(() => {
        const creditTransactions = (0, exports.creditAccountTransactionsStep)({
            order,
            storeCreditAccount,
            creditLines: negativeCreditLines,
        });
        credit_accounts_1.creditAccountsWorkflow.runAsStep({
            input: creditTransactions,
        });
    });
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicmVmdW5kLWNyZWRpdC1saW5lcy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3Mvb3JkZXJzL3dvcmtmbG93cy9yZWZ1bmQtY3JlZGl0LWxpbmVzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUtBLDJEQUFxRTtBQUNyRSxrRUFBcUU7QUFDckUsMkVBTWdEO0FBQ2hELDBDQUl1QjtBQUN2QixrRkFBcUY7QUFFckYsTUFBTSxvQkFBb0IsR0FBRyxJQUFBLDBCQUFVLEVBQ3JDLG1CQUFtQixFQUNuQixLQUFLLFdBQVcsRUFDZCxRQUFRLEVBQ1IsbUJBQW1CLEdBSXBCO0lBQ0Msa0hBQWtIO0lBQ2xILElBQUksQ0FBQyxRQUFRLENBQUMsV0FBVyxJQUFJLG1CQUFtQixDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUUsQ0FBQztRQUM1RCxNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5QixpRUFBaUUsQ0FDbEUsQ0FBQTtJQUNILENBQUM7SUFFRCxPQUFPLElBQUksNEJBQVksQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFBO0FBQ2pDLENBQUMsQ0FDRixDQUFBO0FBb0JEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQTBCRztBQUNVLFFBQUEsNkJBQTZCLEdBQUcsSUFBQSwwQkFBVSxFQUNyRCw2QkFBNkIsRUFDN0IsS0FBSyxXQUNILEVBQ0Usa0JBQWtCLEVBQ2xCLEtBQUssRUFDTCxXQUFXLEdBQ3dCLEVBQ3JDLEVBQUUsU0FBUyxFQUFFO0lBRWIsTUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FDOUIsb0JBQVksQ0FBQyxZQUFZLENBQzFCLENBQUE7SUFFRCxNQUFNLG1CQUFtQixHQUFHLFdBQVcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxVQUFVLEVBQUUsRUFBRSxDQUM1RCxjQUFNLENBQUMsT0FBTyxDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQ3hDLENBQUE7SUFFRCxJQUFJLGlCQUFpQixHQUFHLG1CQUFtQixDQUFDLE1BQU0sQ0FDaEQsQ0FBQyxHQUFHLEVBQUUsVUFBVSxFQUFFLEVBQUUsQ0FDbEIsY0FBTSxDQUFDLEdBQUcsQ0FBQyxHQUFHLEVBQUUsY0FBTSxDQUFDLE9BQU8sQ0FBQyxVQUFVLENBQUMsTUFBTSxDQUFDLENBQUMsWUFBWSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsRUFDckUsY0FBTSxDQUFDLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FDbEIsQ0FBQTtJQUVELElBQUksQ0FBQyxrQkFBa0IsRUFBRSxDQUFDO1FBQ3hCLGtCQUFrQixHQUFHLE1BQU0sTUFBTSxDQUFDLHlCQUF5QixDQUFDO1lBQzFELFdBQVcsRUFBRSxLQUFLLENBQUMsV0FBVztZQUM5QixhQUFhLEVBQUUsS0FBSyxDQUFDLGFBQWE7U0FDbkMsQ0FBQyxDQUFBO0lBQ0osQ0FBQztJQUVELE1BQU0saUJBQWlCLEdBQUc7UUFDeEIsVUFBVSxFQUFFLGtCQUFrQixDQUFDLEVBQUU7UUFDakMsTUFBTSxFQUFFLGlCQUFpQjtRQUN6QixTQUFTLEVBQUUsT0FBTztRQUNsQixZQUFZLEVBQUUsS0FBSyxDQUFDLEVBQUU7UUFDdEIsSUFBSSxFQUFFLHFCQUFxQjtLQUM1QixDQUFBO0lBRUQsT0FBTyxJQUFJLDRCQUFZLENBQUMsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDLENBQUE7QUFDOUMsQ0FBQyxDQUNGLENBQUE7QUFnQkQ7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0dBb0JHO0FBQ1UsUUFBQSx5QkFBeUIsR0FBRyxJQUFBLDhCQUFjLEVBQ3JELHFCQUFxQixFQUNyQixVQUFVLEtBQXFDO0lBQzdDLE1BQU0sVUFBVSxHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDbkMsTUFBTSxFQUFFLE9BQU87UUFDZixPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLFFBQVEsRUFBRTtRQUMvQixNQUFNLEVBQUUsQ0FBQyxJQUFJLEVBQUUsWUFBWSxFQUFFLGFBQWEsRUFBRSxlQUFlLENBQUM7S0FDN0QsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxFQUFFLElBQUksRUFBRSxnQkFBZ0IsRUFBRSxDQUFDLENBQUE7SUFFckMsTUFBTSxLQUFLLEdBQUcsSUFBQSx5QkFBUyxFQUFDLEVBQUUsVUFBVSxFQUFFLEVBQUUsQ0FBQyxFQUFFLFVBQVUsRUFBRSxFQUFFLEVBQUU7UUFDekQsT0FBTyxVQUFVLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFBO0lBQzNCLENBQUMsQ0FBQyxDQUFBO0lBRUYsTUFBTSxhQUFhLEdBQUcsSUFBQSw4QkFBaUIsRUFBQztRQUN0QyxNQUFNLEVBQUUsVUFBVTtRQUNsQixPQUFPLEVBQUUsRUFBRSxFQUFFLEVBQUUsS0FBSyxDQUFDLFdBQVcsRUFBRTtRQUNsQyxNQUFNLEVBQUUsQ0FBQyxJQUFJLEVBQUUsT0FBTyxFQUFFLGFBQWEsQ0FBQztRQUN0QyxPQUFPLEVBQUU7WUFDUCxrQkFBa0IsRUFBRSxJQUFJO1NBQ3pCO0tBQ0YsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxFQUFFLElBQUksRUFBRSxvQkFBb0IsRUFBRSxDQUFDLENBQUE7SUFFekMsTUFBTSxRQUFRLEdBQUcsSUFBQSx5QkFBUyxFQUFDLEVBQUUsYUFBYSxFQUFFLEVBQUUsQ0FBQyxFQUFFLGFBQWEsRUFBRSxFQUFFLEVBQUU7UUFDbEUsT0FBTyxhQUFhLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFBO0lBQzlCLENBQUMsQ0FBQyxDQUFBO0lBRUYsTUFBTSxtQkFBbUIsR0FBRyxJQUFBLHlCQUFTLEVBQUMsRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDLEVBQUUsS0FBSyxFQUFFLEVBQUUsRUFBRTtRQUM3RCxPQUFPLENBQUMsS0FBSyxDQUFDLFlBQVksSUFBSSxFQUFFLENBQUMsQ0FBQyxNQUFNLENBQUMsQ0FBQyxVQUFVLEVBQUUsRUFBRSxDQUN0RCxjQUFNLENBQUMsT0FBTyxDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQ3hDLENBQUE7SUFDSCxDQUFDLENBQUMsQ0FBQTtJQUVGLG9CQUFvQixDQUFDLEVBQUUsUUFBUSxFQUFFLG1CQUFtQixFQUFFLENBQUMsQ0FBQTtJQUV2RCxNQUFNLHdCQUF3QixHQUFHLElBQUEsOEJBQWlCLEVBQUM7UUFDakQsTUFBTSxFQUFFLHNCQUFzQjtRQUM5QixPQUFPLEVBQUU7WUFDUCxXQUFXLEVBQUUsUUFBUSxDQUFDLEVBQUU7WUFDeEIsYUFBYSxFQUFFLEtBQUssQ0FBQyxhQUFhO1NBQ25DO1FBQ0QsTUFBTSxFQUFFLENBQUMsSUFBSSxFQUFFLGFBQWEsRUFBRSxTQUFTLEVBQUUsU0FBUyxFQUFFLFFBQVEsQ0FBQztLQUM5RCxDQUFDLENBQUMsTUFBTSxDQUFDLEVBQUUsSUFBSSxFQUFFLGlDQUFpQyxFQUFFLENBQUMsQ0FBQTtJQUV0RCxNQUFNLGtCQUFrQixHQUFHLElBQUEseUJBQVMsRUFDbEMsRUFBRSx3QkFBd0IsRUFBRSxFQUM1QixDQUFDLEVBQUUsd0JBQXdCLEVBQUUsRUFBRSxFQUFFO1FBQy9CLE9BQU8sd0JBQXdCLENBQUMsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUFBO0lBQ3pDLENBQUMsQ0FDRixDQUFBO0lBRUQsSUFBQSxvQkFBSSxFQUFDLEVBQUUsbUJBQW1CLEVBQUUsRUFBRSxDQUFDLEVBQUUsbUJBQW1CLEVBQUUsRUFBRSxFQUFFO1FBQ3hELE9BQU8sbUJBQW1CLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQTtJQUN2QyxDQUFDLENBQUMsQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFO1FBQ1gsTUFBTSxrQkFBa0IsR0FBRyxJQUFBLHFDQUE2QixFQUFDO1lBQ3ZELEtBQUs7WUFDTCxrQkFBa0I7WUFDbEIsV0FBVyxFQUFFLG1CQUFtQjtTQUNqQyxDQUFDLENBQUE7UUFFRix3Q0FBc0IsQ0FBQyxTQUFTLENBQUM7WUFDL0IsS0FBSyxFQUFFLGtCQUFrQjtTQUMxQixDQUFDLENBQUE7SUFDSixDQUFDLENBQUMsQ0FBQTtBQUNKLENBQUMsQ0FDRixDQUFBIn0=