import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { HttpTypes } from "@zjedene-medusa/framework/types";
import { StoreAddStoreCreditsToCart } from "../../../../../types";
export declare const POST: (req: AuthenticatedMedusaRequest<StoreAddStoreCreditsToCart>, res: MedusaResponse<HttpTypes.StoreCartResponse>) => Promise<void>;
