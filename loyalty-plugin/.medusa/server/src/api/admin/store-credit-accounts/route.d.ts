import { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { AdminCreateStoreCreditAccount, AdminGetStoreCreditAccountsParams, AdminStoreCreditAccountResponse, AdminStoreCreditAccountsResponse } from "../../../types";
export declare const GET: (req: AuthenticatedMedusaRequest<AdminGetStoreCreditAccountsParams>, res: MedusaResponse<AdminStoreCreditAccountsResponse>) => Promise<void>;
export declare const POST: (req: AuthenticatedMedusaRequest<AdminCreateStoreCreditAccount>, res: MedusaResponse<AdminStoreCreditAccountResponse>) => Promise<void>;
