import type { AuthenticatedMedusaRequest, MedusaResponse } from "@zjedene-medusa/framework";
import { AdminGetTransactionsParams, AdminTransactionsResponse } from "../../../../../types";
export declare const GET: (req: AuthenticatedMedusaRequest<AdminGetTransactionsParams>, res: MedusaResponse<AdminTransactionsResponse>) => Promise<void>;
