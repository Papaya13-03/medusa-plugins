import { Context, DAL, FindConfig, InferEntityType, ModulesSdkTypes, SoftDeleteReturn } from "@zjedene-medusa/framework/types";
import { IStoreCreditModuleService, ModuleAccountStats, ModuleAccountTransaction, ModuleCreditAccount, ModuleDebitAccount, ModuleRetrieveAccountStats, ModuleStoreCreditAccount, ModuleStoreCreditAccountFilters, ModuleUpdateStoreCreditAccount } from "../../types";
type InjectedDependencies = {
    baseRepository: DAL.RepositoryService;
    accountTransactionService: ModulesSdkTypes.IMedusaInternalService<any>;
};
declare const StoreCreditService_base: import("@zjedene-medusa/framework/utils").MedusaServiceReturnType<{
    StoreCreditAccount: {
        dto: ModuleStoreCreditAccount;
    };
    AccountTransaction: {
        dto: ModuleAccountTransaction;
    };
}>;
declare class StoreCreditService extends StoreCreditService_base implements IStoreCreditModuleService {
    protected baseRepository_: DAL.RepositoryService;
    protected readonly accountTransactionService_: ModulesSdkTypes.IMedusaInternalService<InferEntityType<ModuleAccountTransaction>>;
    constructor({ baseRepository, accountTransactionService, }: InjectedDependencies);
    listStoreCreditAccounts(filters: ModuleStoreCreditAccountFilters, config?: FindConfig<ModuleStoreCreditAccount>, sharedContext?: Context): Promise<ModuleStoreCreditAccount[]>;
    updateStoreCreditAccounts(data: ModuleUpdateStoreCreditAccount | ModuleUpdateStoreCreditAccount[], sharedContext?: Context): Promise<ModuleStoreCreditAccount[]>;
    deleteStoreCreditAccounts(ids: string | string[], sharedContext?: Context): Promise<void>;
    softDeleteStoreCreditAccounts<TReturnableLinkableKeys extends string = string>(ids: string | string[], config?: SoftDeleteReturn<TReturnableLinkableKeys>, sharedContext?: Context): Promise<Record<string, string[]> | void>;
    retrieveAccountStats(data: ModuleRetrieveAccountStats, sharedContext?: Context): Promise<ModuleAccountStats>;
    creditAccounts_(creditAccountsData: ModuleCreditAccount[], sharedContext?: Context): Promise<ModuleAccountTransaction[]>;
    creditAccounts(data: ModuleCreditAccount[], sharedContext?: Context): Promise<ModuleAccountTransaction[]>;
    debitAccounts(debitAccountsData: ModuleDebitAccount[], sharedContext?: Context): Promise<ModuleAccountTransaction[]>;
    debitAccounts_(debitAccountsData: ModuleDebitAccount[], sharedContext?: Context): Promise<ModuleAccountTransaction[]>;
}
export default StoreCreditService;
