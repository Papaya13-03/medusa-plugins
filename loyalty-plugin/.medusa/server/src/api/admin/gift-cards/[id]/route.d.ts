import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { AdminGiftCardResponse, AdminUpdateGiftCardParams } from "../../../../types";
export declare const GET: (req: AuthenticatedMedusaRequest, res: MedusaResponse<AdminGiftCardResponse>) => Promise<void>;
export declare const POST: (req: AuthenticatedMedusaRequest<AdminUpdateGiftCardParams>, res: MedusaResponse<AdminGiftCardResponse>) => Promise<void>;
