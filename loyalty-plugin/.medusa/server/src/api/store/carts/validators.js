"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreAddStoreCreditsToCart = exports.StoreRemoveGiftCardFromCart = exports.StoreAddGiftCardToCart = void 0;
const zod_1 = require("@zjedene-medusa/framework/zod");
exports.StoreAddGiftCardToCart = zod_1.z.strictObject({
    code: zod_1.z.string(),
});
exports.StoreRemoveGiftCardFromCart = zod_1.z.strictObject({
    code: zod_1.z.string(),
});
exports.StoreAddStoreCreditsToCart = zod_1.z.object({
    amount: zod_1.z.number().optional(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmFsaWRhdG9ycy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy9hcGkvc3RvcmUvY2FydHMvdmFsaWRhdG9ycy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSx1REFBa0Q7QUFHckMsUUFBQSxzQkFBc0IsR0FBRyxPQUFDLENBQUMsWUFBWSxDQUFDO0lBQ25ELElBQUksRUFBRSxPQUFDLENBQUMsTUFBTSxFQUFFO0NBQ2pCLENBQUMsQ0FBQztBQUtVLFFBQUEsMkJBQTJCLEdBQUcsT0FBQyxDQUFDLFlBQVksQ0FBQztJQUN4RCxJQUFJLEVBQUUsT0FBQyxDQUFDLE1BQU0sRUFBRTtDQUNqQixDQUFDLENBQUM7QUFLVSxRQUFBLDBCQUEwQixHQUFHLE9BQUMsQ0FBQyxNQUFNLENBQUM7SUFDakQsTUFBTSxFQUFFLE9BQUMsQ0FBQyxNQUFNLEVBQUUsQ0FBQyxRQUFRLEVBQUU7Q0FDOUIsQ0FBQyxDQUFDIn0=