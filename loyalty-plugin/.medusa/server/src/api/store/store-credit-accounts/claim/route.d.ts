import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { StoreClaimStoreCreditAccountParams, StoreClaimStoreCreditAccountResponse } from "../../../../types";
export declare const POST: (req: AuthenticatedMedusaRequest<StoreClaimStoreCreditAccountParams>, res: MedusaResponse<StoreClaimStoreCreditAccountResponse>) => Promise<void>;
