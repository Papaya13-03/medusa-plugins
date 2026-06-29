"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@zjedene-medusa/framework/utils");
const types_1 = require("../../types");
const account_transaction_1 = __importDefault(require("./models/account-transaction"));
const store_credit_account_1 = __importDefault(require("./models/store-credit-account"));
class StoreCreditService extends (0, utils_1.MedusaService)({ StoreCreditAccount: store_credit_account_1.default, AccountTransaction: account_transaction_1.default }) {
    constructor({ baseRepository, accountTransactionService, }) {
        super(...arguments);
        this.baseRepository_ = baseRepository;
        this.accountTransactionService_ = accountTransactionService;
    }
    // @ts-expect-error
    async listStoreCreditAccounts(filters, config = {}, sharedContext = {}) {
        const accounts = await super.listStoreCreditAccounts(filters, config, sharedContext);
        for (const account of accounts) {
            const stats = await this.retrieveAccountStats({
                account_id: account.id,
            }, sharedContext);
            account.balance = stats.balance;
            account.credits = stats.credits;
            account.debits = stats.debits;
        }
        return accounts;
    }
    /* Entity: StoreCreditAccount */
    // @ts-expect-error
    async updateStoreCreditAccounts(data, sharedContext = {}) {
        /*
          We should only allow updating the whitelisted fields for store credit accounts.
          Changing the customer or currency code will lead to unexpected results where balances are not tracked correctly.
        */
        const whitelistedFields = ["id", "metadata"];
        const normalizedData = Array.isArray(data) ? data : [data];
        normalizedData.forEach((account) => {
            Object.keys(account).forEach((key) => {
                if (whitelistedFields.includes(key)) {
                    throw new Error(`Field ${key} is not allowed to be updated`);
                }
            });
        });
        return await super.updateStoreCreditAccounts(normalizedData, sharedContext);
    }
    // @ts-expect-error
    async deleteStoreCreditAccounts(ids, sharedContext = {}) {
        /*
          TODO: Before deleting the accounts, we should check if the accounts have any transactions.
          If they do, we should throw an error.
    
          We should only allow deleting accounts that have no transactions.
    
          We should not allow deleting accounts that have any transactions.
          We should instead "close" an account only after balance is zero.
        */
        return await super.deleteStoreCreditAccounts(ids, sharedContext);
    }
    // @ts-expect-error
    async softDeleteStoreCreditAccounts(ids, config, sharedContext = {}) {
        /*
          TODO: Before soft deleting the accounts, we should check if the accounts have any transactions.
          If they do, we should throw an error.
    
          We should only allow soft deleting accounts that have no transactions.
    
          We should not allow soft deleting accounts that have any transactions.
          We should instead "close" an account only after balance is zero.
        */
        return await super.softDeleteStoreCreditAccounts(ids, config, sharedContext);
    }
    /* Entity: AccountTransaction */
    async retrieveAccountStats(data, sharedContext = {}) {
        const manager = sharedContext.transactionManager ??
            sharedContext.manager;
        const knex = manager.getTransactionContext() ?? manager.getKnex();
        const { account_id } = data;
        const account = await super.retrieveStoreCreditAccount(account_id, {}, sharedContext);
        // TODO: For higher accuracy and precision, we should run the transaction amounts through big number
        // in memory and then use that value for the balance.
        // We need to figure out clever ways to do this without running too many calculations in memory
        const accountBalanceQuery = knex("store_credit_account as account")
            .select({
            id: "account.id",
            credits: knex.raw(`SUM(CASE WHEN at.type = 'credit' THEN at.amount ELSE 0 END)`),
            debits: knex.raw(`SUM(CASE WHEN at.type = 'debit' THEN at.amount ELSE 0 END)`),
            balance: knex.raw(`SUM(CASE WHEN at.type = 'credit' THEN at.amount::numeric ELSE -at.amount::numeric END)`),
        })
            .leftJoin("store_credit_account_transaction as at", "at.account_id", "account.id")
            .where("account.id", account.id)
            .groupBy("account.id");
        const accountBalances = await accountBalanceQuery;
        const accountBalance = accountBalances[0];
        const response = {
            id: account.id,
            balance: utils_1.MathBN.convert(accountBalance.balance).toNumber(),
            debits: utils_1.MathBN.convert(accountBalance.debits).toNumber(),
            credits: utils_1.MathBN.convert(accountBalance.credits).toNumber(),
        };
        return await this.baseRepository_.serialize(response);
    }
    async creditAccounts_(creditAccountsData, sharedContext = {}) {
        const transactions = [];
        for (const data of creditAccountsData) {
            const { account_id, amount, reference, reference_id, note } = data;
            if (!account_id) {
                throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Account ID is required");
            }
            if (!(0, utils_1.isDefined)(amount)) {
                throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Amount is required");
            }
            const storeCreditAccount = await super.retrieveStoreCreditAccount(account_id, {}, sharedContext);
            const createdTransactions = await this.accountTransactionService_.create([
                {
                    account_id: storeCreditAccount.id,
                    amount,
                    type: types_1.TransactionType.CREDIT,
                    reference,
                    reference_id,
                    note,
                },
            ], sharedContext);
            transactions.push(...createdTransactions);
        }
        return transactions;
    }
    async creditAccounts(data, sharedContext = {}) {
        const transactions = await this.creditAccounts_(data, sharedContext);
        return await this.baseRepository_.serialize(transactions);
    }
    async debitAccounts(debitAccountsData, sharedContext = {}) {
        const transactions = await this.debitAccounts_(debitAccountsData, sharedContext);
        return await this.baseRepository_.serialize(transactions);
    }
    async debitAccounts_(debitAccountsData, sharedContext = {}) {
        const manager = sharedContext.transactionManager;
        const transactions = [];
        for (const data of debitAccountsData) {
            const { account_id, amount, reference, reference_id, note } = data;
            const amountBN = utils_1.MathBN.convert(amount);
            if (!account_id) {
                throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Account ID is required");
            }
            if (!(0, utils_1.isDefined)(amount)) {
                throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Amount is required");
            }
            if (amountBN.lte(0)) {
                throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Amount must be greater than 0");
            }
            const accountStats = await this.retrieveAccountStats({ account_id }, sharedContext);
            if (utils_1.MathBN.convert(accountStats.balance).lt(amountBN)) {
                throw new utils_1.MedusaError(utils_1.MedusaError.Types.INVALID_DATA, "Insufficient balance");
            }
            const createdTransaction = await this.accountTransactionService_.create({
                account_id: accountStats.id,
                amount: amountBN,
                type: types_1.TransactionType.DEBIT,
                reference,
                reference_id,
                note,
            }, sharedContext);
            transactions.push(createdTransaction);
            await manager.flush();
        }
        return transactions;
    }
}
__decorate([
    (0, utils_1.InjectManager)()
    // @ts-expect-error
    ,
    __param(2, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "listStoreCreditAccounts", null);
__decorate([
    (0, utils_1.InjectTransactionManager)()
    // @ts-expect-error
    ,
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "updateStoreCreditAccounts", null);
__decorate([
    (0, utils_1.InjectTransactionManager)()
    // @ts-expect-error
    ,
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "deleteStoreCreditAccounts", null);
__decorate([
    (0, utils_1.InjectTransactionManager)()
    // @ts-expect-error
    ,
    __param(2, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "softDeleteStoreCreditAccounts", null);
__decorate([
    (0, utils_1.InjectManager)(),
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "retrieveAccountStats", null);
__decorate([
    (0, utils_1.InjectTransactionManager)(),
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "creditAccounts_", null);
__decorate([
    (0, utils_1.InjectManager)(),
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "creditAccounts", null);
__decorate([
    (0, utils_1.InjectManager)(),
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "debitAccounts", null);
__decorate([
    (0, utils_1.InjectTransactionManager)(),
    __param(1, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Object]),
    __metadata("design:returntype", Promise)
], StoreCreditService.prototype, "debitAccounts_", null);
exports.default = StoreCreditService;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL3N0b3JlLWNyZWRpdC9zZXJ2aWNlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBU0EsMkRBUXlDO0FBRXpDLHVDQVdxQjtBQUNyQix1RkFBOEQ7QUFDOUQseUZBQStEO0FBTy9ELE1BQU0sa0JBQ0osU0FBUSxJQUFBLHFCQUFhLEVBR2xCLEVBQUUsa0JBQWtCLEVBQWxCLDhCQUFrQixFQUFFLGtCQUFrQixFQUFsQiw2QkFBa0IsRUFBRSxDQUFDO0lBUTlDLFlBQVksRUFDVixjQUFjLEVBQ2QseUJBQXlCLEdBQ0o7UUFDckIsS0FBSyxDQUFDLEdBQUcsU0FBUyxDQUFDLENBQUM7UUFFcEIsSUFBSSxDQUFDLGVBQWUsR0FBRyxjQUFjLENBQUM7UUFDdEMsSUFBSSxDQUFDLDBCQUEwQixHQUFHLHlCQUF5QixDQUFDO0lBQzlELENBQUM7SUFJSyxBQUROLG1CQUFtQjtJQUNuQixLQUFLLENBQUMsdUJBQXVCLENBQzNCLE9BQXdDLEVBQ3hDLFNBQStDLEVBQUUsRUFDaEMsZ0JBQXlCLEVBQUU7UUFFNUMsTUFBTSxRQUFRLEdBQUcsTUFBTSxLQUFLLENBQUMsdUJBQXVCLENBQ2xELE9BQU8sRUFDUCxNQUFNLEVBQ04sYUFBYSxDQUNkLENBQUM7UUFFRixLQUFLLE1BQU0sT0FBTyxJQUFJLFFBQVEsRUFBRSxDQUFDO1lBQy9CLE1BQU0sS0FBSyxHQUFHLE1BQU0sSUFBSSxDQUFDLG9CQUFvQixDQUMzQztnQkFDRSxVQUFVLEVBQUUsT0FBTyxDQUFDLEVBQUU7YUFDdkIsRUFDRCxhQUFhLENBQ2QsQ0FBQztZQUVGLE9BQU8sQ0FBQyxPQUFPLEdBQUcsS0FBSyxDQUFDLE9BQU8sQ0FBQztZQUNoQyxPQUFPLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUM7WUFDaEMsT0FBTyxDQUFDLE1BQU0sR0FBRyxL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