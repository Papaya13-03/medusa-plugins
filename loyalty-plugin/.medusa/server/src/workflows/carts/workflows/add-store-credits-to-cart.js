"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addStoreCreditsToCartWorkflow = exports.validateCartStep = exports.validateCustomerStoreCreditAccountStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
/**
 * This step validates that a customer's store credit account exists and has a positive
 * balance. It throws an error if the account is not found or has no balance.
 *
 * @example
 * const data = validateCustomerStoreCreditAccountStep({
 *   storeCreditAccount: {
 *     id: "sca_123",
 *     balance: 100,
 *     // other store credit account properties...
 *   },
 * })
 */
exports.validateCustomerStoreCreditAccountStep = (0, workflows_sdk_1.createStep)("validate-customer-store-credit-account", async function ({ storeCreditAccount, }) {
    if (!storeCreditAccount) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Store credit account not found for the customer on the cart in that currency.`);
    }
    if (utils_1.MathBN.convert(storeCreditAccount.balance).lte(0)) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Store credit account has no balance`);
    }
});
/**
 * This step validates that a cart is eligible for store credit usage. It throws an
 * error if the cart is not found, does not have a customer, or does not have a
 * currency set.
 *
 * @example
 * const data = validateCartStep({
 *   cart: { ...cart, customer_id: "cust_123", currency_code: "usd" },
 *   input: { cart_id: "cart_123" },
 * })
 */
exports.validateCartStep = (0, workflows_sdk_1.createStep)("validate-cart", async function ({ cart, input, }) {
    if (!cart) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Cart with id ${input.cart_id} not found`);
    }
    if (!cart.customer_id) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Cart's customer must be set to add store credits`);
    }
    if (!cart.currency_code) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Cart's currency must be set to add store credits`);
    }
});
/**
 * This workflow applies store credits to a cart. It removes any existing store-credit
 * lines and creates a new credit line for the specified amount, or for the full store
 * credit balance if no amount is specified. The customer must be set on the cart and
 * have a store credit account in the cart's currency.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around applying store credits to carts.
 *
 * @example
 * const { result } = await addStoreCreditsToCartWorkflow(container)
 *   .run({
 *     input: {
 *       cart_id: "cart_123",
 *       amount: 50,
 *     },
 *   })
 *
 * @summary
 *
 * Apply store credits to a cart.
 */
exports.addStoreCreditsToCartWorkflow = (0, workflows_sdk_1.createWorkflow)("add-store-credits-to-cart", function (input) {
    const cartQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "cart",
        filters: { id: input.cart_id },
        fields: ["id", "currency_code", "total", "customer_id", "credit_lines.*"],
    }).config({ name: "get-cart-query" });
    const cart = (0, workflows_sdk_1.transform)({ cartQuery }, ({ cartQuery }) => {
        return cartQuery.data[0];
    });
    (0, exports.validateCartStep)({ cart, input });
    const storeCreditAccountQuery = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        filters: {
            customer_id: cart.customer_id,
            currency_code: cart.currency_code,
        },
        fields: ["id", "balance"],
    }).config({ name: "get-store-credit-account-query" });
    const storeCreditAccount = (0, workflows_sdk_1.transform)({ storeCreditAccountQuery }, ({ storeCreditAccountQuery }) => {
        return storeCreditAccountQuery.data[0];
    });
    (0, exports.validateCustomerStoreCreditAccountStep)({
        storeCreditAccount,
    });
    const creditLineActions = (0, workflows_sdk_1.transform)({ storeCreditAccount, cart, input }, ({ storeCreditAccount, cart, input }) => {
        const creditLinesToCreate = [];
        const creditLinesToDelete = (cart.credit_lines ?? [])
            .filter((creditLine) => creditLine.reference === "store-credit")
            .map((creditLine) => creditLine.id);
        let amount = input.amount
            ? utils_1.MathBN.convert(input.amount)
            : utils_1.MathBN.convert(storeCreditAccount.balance);
        if ((0, utils_1.isDefined)(input.amount) &&
            utils_1.MathBN.convert(amount).gt(utils_1.MathBN.convert(storeCreditAccount.balance))) {
            throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, `Amount is greater than the store credit account balance`);
        }
        if (amount.gt(0)) {
            creditLinesToCreate.push({
                cart_id: cart.id,
                amount: utils_1.MathBN.min(amount, cart.total).toNumber(),
                reference: "store-credit",
                reference_id: storeCreditAccount.id,
                metadata: {},
            });
        }
        return {
            creditLinesToCreate,
            creditLinesToDelete,
        };
    });
    const [_deletedCreditLines, createdCreditLines] = (0, workflows_sdk_1.parallelize)(core_flows_1.deleteCartCreditLinesWorkflow.runAsStep({
        input: {
            id: creditLineActions.creditLinesToDelete,
        },
    }), core_flows_1.createCartCreditLinesWorkflow.runAsStep({
        input: creditLineActions.creditLinesToCreate,
    }));
    core_flows_1.refreshCartItemsWorkflow.runAsStep({
        input: { cart_id: input.cart_id },
    });
    return new workflows_sdk_1.WorkflowResponse(createdCreditLines);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYWRkLXN0b3JlLWNyZWRpdHMtdG8tY2FydC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy93b3JrZmxvd3MvY2FydHMvd29ya2Zsb3dzL2FkZC1zdG9yZS1jcmVkaXRzLXRvLWNhcnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQ0EsMkRBQWlGO0FBQ2pGLGtFQUsyQztBQUMzQywyRUFNaUQ7QUFjakQ7Ozs7Ozs7Ozs7OztHQVlHO0FBQ1UsUUFBQSxzQ0FBc0MsR0FBRyxJQUFBLDBCQUFVLEVBQzlELHdDQUF3QyxFQUN4QyxLQUFLLFdBQVcsRUFDZCxrQkFBa0IsR0FDMEI7SUFDNUMsSUFBSSxDQUFDLGtCQUFrQixFQUFFLENBQUM7UUFDeEIsTUFBTSxJQUFJLG1CQUFXLENBQ25CLG1CQUFXLENBQUMsS0FBSyxDQUFDLFlBQVksRUFDOUIsK0VBQStFLENBQ2hGLENBQUM7SUFDSixDQUFDO0lBRUQsSUFBSSxjQUFNLENBQUMsT0FBTyxDQUFDLGtCQUFrQixDQUFDLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDO1FBQ3RELE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLHFDQUFxQyxDQUN0QyxDQUFDO0lBQ0osQ0FBQztBQUNILENBQUMsQ0FDRixDQUFDO0FBZ0JGOzs7Ozs7Ozs7O0dBVUc7QUFDVSxRQUFBLGdCQUFnQixHQUFHLElBQUEsMEJBQVUsRUFDeEMsZUFBZSxFQUNmLEtBQUssV0FBVyxFQUNkLElBQUksRUFDSixLQUFLLEdBQ2lCO0lBQ3RCLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQztRQUNWLE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLGdCQUFnQixLQUFLLENBQUMsT0FBTyxZQUFZLENBQzFDLENBQUM7SUFDSixDQUFDO0lBRUQsSUFBSSxDQUFDLElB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