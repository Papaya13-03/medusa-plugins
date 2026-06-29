import { ModuleCreateStoreCreditAccount } from "../../../types";
/**
 * Data for creating one or more store credit accounts.
 */
export type CreateStoreCreditAccountsStepInput = ModuleCreateStoreCreditAccount[];
/**
 * This step creates store credit accounts. If no code is provided, a unique code
 * prefixed with "SC" is automatically generated. The step supports rollback by
 * deleting the created accounts.
 *
 * @example
 * const data = createStoreCreditAccountsStep([
 *   {
 *     currency_code: "usd",
 *     customer_id: "cust_123",
 *   },
 * ])
 */
export declare const createStoreCreditAccountsStep: import("@zjedene-medusa/framework/workflows-sdk").StepFunction<CreateStoreCreditAccountsStepInput, import("../../../types").ModuleStoreCreditAccount[]>;
