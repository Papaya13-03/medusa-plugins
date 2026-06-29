import { ModuleCreditAccount } from "../../../types";
/**
 * Data for crediting one or more store credit accounts.
 */
export type CreditAccountStepInput = ModuleCreditAccount[];
/**
 * This step credits one or more store credit accounts with transactions.
 * The step supports rollback by deleting the created transactions.
 *
 * @example
 * const data = creditAccountStep([
 *   {
 *     account_id: "sca_123",
 *     amount: 100,
 *     reference: "gift_card",
 *     reference_id: "gc_123",
 *   },
 * ])
 */
export declare const creditAccountStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<CreditAccountStepInput, import("../../../types").ModuleAccountTransaction[]>;
