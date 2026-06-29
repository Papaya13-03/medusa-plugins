import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Toaster } from "@medusajs/ui";
import { CreditCard } from "@medusajs/icons";
import { StoreCreditAccountsTable } from "./components/store-credit-accounts-table/table";

const StoreCreditAccountsPage = () => {
  return (
    <>
      <StoreCreditAccountsTable />

      <Toaster />
    </>
  );
};

export const config = defineRouteConfig({
  label: "Store Credits",
  icon: CreditCard,
});

export default StoreCreditAccountsPage;
