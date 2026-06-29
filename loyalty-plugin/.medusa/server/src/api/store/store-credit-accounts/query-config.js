"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listStoreCreditAccountsTransformQueryConfig = exports.retrieveStoreCreditAccountTransformQueryConfig = exports.storeCreditAccountFields = void 0;
exports.storeCreditAccountFields = [
    "id",
    "currency_code",
    "customer_id",
    "*customer",
    "credits",
    "debits",
    "balance",
    "updated_at",
    "created_at",
    "metadata",
];
exports.retrieveStoreCreditAccountTransformQueryConfig = {
    defaults: exports.storeCreditAccountFields,
    isList: false,
};
exports.listStoreCreditAccountsTransformQueryConfig = {
    defaults: exports.storeCreditAccountFields,
    isList: true,
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicXVlcnktY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL2FwaS9zdG9yZS9zdG9yZS1jcmVkaXQtYWNjb3VudHMvcXVlcnktY29uZmlnLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFhLFFBQUEsd0JBQXdCLEdBQUc7SUFDdEMsSUFBSTtJQUNKLGVBQWU7SUFDZixhQUFhO0lBQ2IsV0FBVztJQUNYLFNBQVM7SUFDVCxRQUFRO0lBQ1IsU0FBUztJQUNULFlBQVk7SUFDWixZQUFZO0lBQ1osVUFBVTtDQUNYLENBQUM7QUFFVyxRQUFBLDhDQUE4QyxHQUFHO0lBQzVELFFBQVEsRUFBRSxnQ0FBd0I7SUFDbEMsTUFBTSxFQUFFLEtBQUs7Q0FDZCxDQUFDO0FBRVcsUUFBQSwyQ0FBMkMsR0FBRztJQUN6RCxRQUFRLEVBQUUsZ0NBQXdCO0lBQ2xDLE1BQU0sRUFBRSxJQUFJO0NBQ2IsQ0FBQyJ9