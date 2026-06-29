import { ModuleDebitAccount } from "../../../types";
/**
 * Data for debiting one or more store credit accounts.
 */
export type DebitAccountStepInput = ModuleDebitAccount[];
/**
 * This step debits one or more store credit accounts by creating debit transactions.
 * The step supports rollback by deleting the created transactions.
 *
 * @example
 * const data = debitAccountStep([
 *   {
 *     account_id: "sca_123",
 *     amount: 50,
 *     reference: "cart",
 *     reference_id: "cart_123",
 *   },
 * ])
 */
export declare const debitAccountStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<DebitAccountStepInput, import("../../../types").ModuleAccountTransaction[]>;
