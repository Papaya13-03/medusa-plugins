import { OrderCreditLineDTO, OrderDTO } from "@zjedene-medusa/framework/types";
import { ModuleStoreCreditAccount } from "../../../types";
/**
 * Input to prepare credit transactions for refunding negative order credit lines.
 */
export interface CreditAccountTransactionsStepInput {
    /**
     * The order whose credit lines are being refunded.
     */
    order: OrderDTO;
    /**
     * The customer's store credit account to credit. If not found, one will be created.
     */
    storeCreditAccount: ModuleStoreCreditAccount;
    /**
     * The negative credit lines to refund.
     */
    creditLines: OrderCreditLineDTO[];
}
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
export declare const creditAccountTransactionsStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<CreditAccountTransactionsStepInput, {
    account_id: string;
    amount: BigNumber;
    reference: string;
    reference_id: string;
    note: string;
}[]>;
/**
 * Input to refund negative order credit lines to a customer's store credit account.
 */
export interface RefundCreditLinesWorkflowInput {
    /**
     * The ID of the order whose credit lines should be refunded.
     */
    order_id: string;
    /**
     * The credit lines to process for refund.
     */
    credit_lines: OrderCreditLineDTO[];
}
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
export declare const refundCreditLinesWorkflow: import("@zjedene-medusa/framework/workflows-sdk").ReturnWorkflow<RefundCreditLinesWorkflowInput, unknown, any[]>;
