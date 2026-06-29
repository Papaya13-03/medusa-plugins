"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreGetStoreCreditAccountsParams = exports.StoreClaimStoreCreditAccountParams = exports.StoreGetStoreCreditAccountParams = void 0;
const validators_1 = require("@zjedene-medusa/medusa/api/utils/validators");
const zod_1 = require("@zjedene-medusa/framework/zod");
exports.StoreGetStoreCreditAccountParams = zod_1.z.object({});
exports.StoreClaimStoreCreditAccountParams = zod_1.z.object({
    code: zod_1.z.string(),
});
exports.StoreGetStoreCreditAccountsParams = zod_1.z.strictObject({
    ...(0, validators_1.createFindParams)({
        limit: 15,
        offset: 0,
    }).shape,
    currency_code: zod_1.z.string(),
    created_at: (0, validators_1.createOperatorMap)().optional(),
    updated_at: (0, validators_1.createOperatorMap)().optional(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmFsaWRhdG9ycy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy9hcGkvc3RvcmUvc3RvcmUtY3JlZGl0LWFjY291bnRzL3ZhbGlkYXRvcnMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsNEVBR3FEO0FBQ3JELHVEQUFrRDtBQUtyQyxRQUFBLGdDQUFnQyxHQUFHLE9BQUMsQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLENBQUM7QUFLaEQsUUFBQSxrQ0FBa0MsR0FBRyxPQUFDLENBQUMsTUFBTSxDQUFDO0lBQ3pELElBQUksRUFBRSxPQUFDLENBQUMsTUFBTSxFQUFFO0NBQ2pCLENBQUMsQ0FBQztBQUtVLFFBQUEsaUNBQWlDLEdBQUcsT0FBQyxDQUFDLFlBQVksQ0FBQztJQUM5RCxHQUFHLElBQUEsNkJBQWdCLEVBQUM7UUFDbEIsS0FBSyxFQUFFLEVBQUU7UUFDVCxNQUFNLEVBQUUsQ0FBQztLQUNWLENBQUMsQ0FBQyxLQUFLO0lBQ1IsYUFBYSxFQUFFLE9BQUMsQ0FBQyxNQUFNLEVBQUU7SUFDekIsVUFBVSxFQUFFLElBQUEsOEJBQWlCLEdBQUUsQ0FBQyxRQUFRLEVBQUU7SUFDMUMsVUFBVSxFQUFFLElBQUEsOEJBQWlCLEdBQUUsQ0FBQyxRQUFRLEVBQUU7Q0FDM0MsQ0FBQyxDQUFDIn0=