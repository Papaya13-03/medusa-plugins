import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { StoreGetStoreCreditAccountsParams, StoreStoreCreditAccountsResponse } from "../../../types";
export declare const GET: (req: AuthenticatedMedusaRequest<StoreGetStoreCreditAccountsParams>, res: MedusaResponse<StoreStoreCreditAccountsResponse>) => Promise<void>;
