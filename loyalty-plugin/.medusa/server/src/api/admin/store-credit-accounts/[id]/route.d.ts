import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { AdminGetStoreCreditAccountsParams, AdminStoreCreditAccountResponse } from "../../../../types";
export declare const GET: (req: AuthenticatedMedusaRequest<null, AdminGetStoreCreditAccountsParams>, res: MedusaResponse<AdminStoreCreditAccountResponse>) => Promise<void>;
