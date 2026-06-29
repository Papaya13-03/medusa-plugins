"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePresenceOfStep = void 0;
const utils_1 = require("@zjedene-medusa/framework/utils");
const workflows_sdk_1 = require("@zjedene-medusa/framework/workflows-sdk");
/**
 * This step validates that an entity is present. It throws a NOT_FOUND error if
 * the entity is falsy.
 *
 * @example
 * const data = validatePresenceOfStep({
 *   entity: customer,
 *   entityName: "Customer",
 *   identifier: "cust_123",
 * })
 */
exports.validatePresenceOfStep = (0, workflows_sdk_1.createStep)("validate-presence-of", async function ({ entity, entityName, identifier, }) {
    if (!entity) {
        throw new utils_1.MedusaError(utils_1.MedusaError.Types.NOT_FOUND, `${entityName} ${identifier} not found`);
    }
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmFsaWRhdGUtcHJlc2VuY2Utb2YuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvd29ya2Zsb3dzL2NvbW1vbi9zdGVwcy92YWxpZGF0ZS1wcmVzZW5jZS1vZi50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSwyREFBOEQ7QUFDOUQsMkVBQXFFO0FBb0JyRTs7Ozs7Ozs7OztHQVVHO0FBQ1UsUUFBQSxzQkFBc0IsR0FBRyxJQUFBLDBCQUFVLEVBQzlDLHNCQUFzQixFQUN0QixLQUFLLFdBQVcsRUFDZCxNQUFNLEVBQ04sVUFBVSxFQUNWLFVBQVUsR0FDa0I7SUFDNUIsSUFBSSxDQUFDLE1BQU0sRUFBRSxDQUFDO1FBQ1osTUFBTSxJQUFJLG1CQUFXLENBQ25CLG1CQUFXLENBQUMsS0FBSyxDQUFDLFNBQVMsRUFDM0IsR0FBRyxVQUFVLElBQUksVUFBVSxZQUFZLENBQ3hDLENBQUM7SUFDSixDQUFDO0FBQ0gsQ0FBQyxDQUNGLENBQUMifQ==