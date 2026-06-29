import { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { AdminCreateGiftCardParams, AdminGetGiftCardsParams, AdminGiftCardResponse, AdminGiftCardsResponse } from "../../../types";
export declare const GET: (req: AuthenticatedMedusaRequest<AdminGetGiftCardsParams>, res: MedusaResponse<AdminGiftCardsResponse>) => Promise<void>;
export declare const POST: (req: AuthenticatedMedusaRequest<AdminCreateGiftCardParams>, res: MedusaResponse<AdminGiftCardResponse>) => Promise<void>;
