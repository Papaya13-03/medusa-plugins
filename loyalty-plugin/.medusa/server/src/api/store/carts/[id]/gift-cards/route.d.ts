import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { HttpTypes } from "@zjedene-medusa/framework/types";
import { StoreAddGiftCardToCart, StoreRemoveGiftCardFromCart } from "../../../../../types";
export declare const POST: (req: AuthenticatedMedusaRequest<StoreAddGiftCardToCart>, res: MedusaResponse<HttpTypes.StoreCartResponse>) => Promise<void>;
export declare const DELETE: (req: AuthenticatedMedusaRequest<StoreRemoveGiftCardFromCart>, res: MedusaResponse<HttpTypes.StoreCartResponse>) => Promise<void>;
