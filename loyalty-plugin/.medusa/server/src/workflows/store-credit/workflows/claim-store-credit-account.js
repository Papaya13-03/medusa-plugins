"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.claimStoreCreditAccountWorkflow = exports.validateSourceStoreCreditAccountsStep = exports.validateClaimStoreCreditAccountInputStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const core_flows_1 = require("@zjedene-medusa/medusa/core-flows");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
const debit_account_1 = require("../steps/debit-account");
const credit_account_1 = require("../steps/credit-account");
const create_store_credit_accounts_1 = require("../steps/create-store-credit-accounts");
/**
 * This step validates the input for claiming a store credit account. It throws an
 * error if the code or customer ID is missing, or if the customer does not have a
 * registered account.
 *
 * @example
 * const data = validateClaimStoreCreditAccountInputStep({
 *   input: { code: "SC-XXXX", customer_id: "cust_123" },
 *   customer: {
 *     has_account: true
 *     // other customer properties...
 *   },
 * })
 */
exports.validateClaimStoreCreditAccountInputStep = (0, workflows_sdk_1.createStep)("validate-claim-store-credit-account-input", async function (args) {
    const { input, customer } = args;
    if (!(0, utils_1.isPresent)(input.code)) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Code is required to claim a store credit account");
    }
    if (!input.customer_id) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Customer Id is required to claim a store credit account");
    }
    if (!customer.has_account) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Only customers with an account can claim a store credit account");
    }
});
/**
 * This step validates that the source store credit account can be claimed by the customer. It checks that
 * the source account is not already owned by the customer, that it does not belong to another customer, and
 * that it has a balance greater than 0. It throws an error if any of these conditions are not met.
 *
 * @example
 * validateSourceStoreCreditAccountsStep({
 *   sourceStoreCreditAccount: {
 *     id: "sca_123",
 *     customer_id: null,
 *     balance: 1000,
 *     // other store credit account properties...
 *   },
 *   targetStoreCreditAccount: {
 *     id: "sca_456",
 *     customer_id: "cust_123",
 *     balance: 500,
 *     // other store credit account properties...
 *   },
 * })
 */
exports.validateSourceStoreCreditAccountsStep = (0, workflows_sdk_1.createStep)("validate-source-store-credit-account", async function (args) {
    const { sourceStoreCreditAccount, targetStoreCreditAccount } = args;
    if (sourceStoreCreditAccount.id === targetStoreCreditAccount.id) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Customer already owns the store credit account");
    }
    if (sourceStoreCreditAccount.customer_id) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Cannot claim a store credit account that belongs to a customer");
    }
    if (utils_1.MathBN.convert(sourceStoreCreditAccount.balance).lte(0)) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Cannot claim a store credit account with no balance");
    }
});
/**
 * This workflow claims an anonymous store credit account for a customer. It transfers
 * the balance from the source account (identified by code) to the customer's store credit
 * account in the same currency. If the customer does not have an account in that currency,
 * a new one is created. The customer must have a registered account to claim.
 *
 * You can use this workflow within your own customizations or custom workflows,
 * allowing you to wrap custom logic around claiming store credit accounts.
 *
 * @example
 * await claimStoreCreditAccountWorkflow(container)
 *   .run({
 *     input: {
 *       code: "SC-XXXX-XXXX",
 *       customer_id: "cust_123",
 *     },
 *   })
 *
 * @summary
 *
 * Claim an anonymous store credit account for a customer.
 */
exports.claimStoreCreditAccountWorkflow = (0, workflows_sdk_1.createWorkflow)("claim-store-credit-account", function (input) {
    const sourceStoreCreditAccountData = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        fields: ["id", "code", "customer_id", "currency_code", "balance"],
        filters: { code: input.code },
    }).config({
        name: "source-store-credit-account-data",
    });
    const sourceStoreCreditAccount = (0, workflows_sdk_1.transform)({ sourceStoreCreditAccountData }, ({ sourceStoreCreditAccountData }) => {
        return sourceStoreCreditAccountData.data[0];
    });
    const accountCurrencyCode = (0, workflows_sdk_1.transform)({ sourceStoreCreditAccount }, ({ sourceStoreCreditAccount }) => {
        return sourceStoreCreditAccount.currency_code;
    });
    const customerData = (0, core_flows_1.useQueryGraphStep)({
        entity: "customer",
        fields: ["id", "email", "has_account"],
        filters: { id: input.customer_id },
    }).config({
        name: "customer-data",
    });
    const customer = (0, workflows_sdk_1.transform)({ customerData }, ({ customerData }) => {
        return customerData.data[0];
    });
    (0, exports.validateClaimStoreCreditAccountInputStep)({ input, customer });
    const existingCustomerStoreCreditAccountData = (0, core_flows_1.useQueryGraphStep)({
        entity: "store_credit_account",
        fields: ["id", "code", "customer_id", "currency_code", "balance"],
        filters: {
            customer_id: input.customer_id,
            currency_code: accountCurrencyCode,
        },
    }).config({
        name: "existing-customer-store-credit-account-data",
    });
    const existingCustomerStoreCreditAccount = (0, workflows_sdk_1.transform)({ existingCustomerStoreCreditAccountData }, ({ existingCustomerStoreCreditAccountData }) => {
        return existingCustomerStoreCreditAccountData.data[0];
    });
    const createdStoreCreditAccount = (0, workflows_sdk_1.when)("store-account-does-not-exist", { existingCustomerStoreCreditAccount }, ({ existingCustomerStoreCreditAccount }) => !existingCustomerStoreCreditAccount).then(() => {
        return (0, create_store_credit_accounts_1.createStoreCreditAccountsStep)([
            {
                customer_id: input.customer_id,
                currency_code: sourceStoreCreditAccount.currency_code,
            },
        ])[0];
    });
    const targetStoreCreditAccount = (0, workflows_sdk_1.transform)({
        existingCustomerStoreCreditAccount,
        createdStoreCreditAccount,
    }, ({ existingCustomerStoreCreditAccount, createdStoreCreditAccount }) => {
        return existingCustomerStoreCreditAccount || createdStoreCreditAccount;
    });
    const balanceToTransfer = (0, workflows_sdk_1.transform)({
        sourceStoreCreditAccount,
    }, ({ sourceStoreCreditAccount }) => {
        return utils_1.MathBN.convert(sourceStoreCreditAccount.balance);
    });
    (0, exports.validateSourceStoreCreditAccountsStep)({
        sourceStoreCreditAccount,
        targetStoreCreditAccount,
    });
    (0, debit_account_1.debitAccountStep)([
        {
            account_id: sourceStoreCreditAccount.id,
            amount: balanceToTransfer,
            reference: "store-credit",
            reference_id: targetStoreCreditAccount.id,
        },
    ]);
    (0, credit_account_1.creditAccountStep)([
        {
            account_id: targetStoreCreditAccount.id,
            amount: balanceToTransfer,
            reference: "store-credit",
            reference_id: sourceStoreCreditAccount.id,
        },
    ]);
    return new workflows_sdk_1.WorkflowResponse(void 0);
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2xhaW0tc3RvcmUtY3JlZGl0LWFjY291bnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL3N0b3JlLWNyZWRpdC93b3JrZmxvd3MvY2xhaW0tc3RvcmUtY3JlZGl0LWFjY291bnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsMkRBQWlGO0FBQ2pGLGtFQUFzRTtBQUN0RSwyRUFNaUQ7QUFJakQsMERBQTBEO0FBQzFELDREQUE0RDtBQUM1RCx3RkFBc0Y7QUE4QnRGOzs7Ozs7Ozs7Ozs7O0dBYUc7QUFDVSxRQUFBLHdDQUF3QyxHQUFHLElBQUEsMEJBQVUsRUFDaEUsMkNBQTJDLEVBQzNDLEtBQUssV0FBVyxJQUFtRDtJQUNqRSxNQUFNLEVBQUUsS0FBSyxFQUFFLFFBQVEsRUFBRSxHQUFHLElBQUksQ0FBQztJQUVqQyxJQUFJLENBQUMsSUFBQSxpQkFBUyxFQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDO1FBQzNCLE1BQU0sSUFBSSxtQkFBVyxDQUNuQixtQkFBVyxDQUFDLEtBQUssQ0FBQyxZQUFZLEVBQzlCLGtEQUFrRCxDQUNuRCxDQUFDO0lBQ0osQ0FBQztJQUVELElBQUksQ0FBQyxLQUFLLENBQUMsV0FBVyxFQUFFLENBQUM7UUFDdkIsTUFBTSxJQUFJLG1CQUFXLENBQ25CLG1CQUFXLENBQUMsS0FBSyxDQUFDLFlBQVksRUFDOUIseURBQXlELENBQzFELENBQUM7SUFDSixDQUFDO0lBRUQsSUFBSSxDQUFDLFFBQVEsQ0FBQyxXQUFXLEVBQUUsQ0FBQztRQUMxQixNQUFNLElBQUksbUJBQVcsQ0FDbkIsbUJBQVcsQ0FBQyxLQUFLLENBQUMsWUFBWSxFQUM5QixpRUFBaUUsQ0FDbEUsQ0FBQztJQUNKLENBQUM7QUFDSCxDQUFDLENBQ0YsQ0FBQztBQUVGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztHQW9CRztBQUNVLFFBQUEscUNBQXFDLEdBQUcsSUFBQSwwQkFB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