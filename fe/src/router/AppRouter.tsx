import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';

// CRM Pages
import { DashboardPage } from '@/pages/crm/dashboard/DashboardPage';
import { CustomersPage } from '@/pages/crm/customers/CustomersPage';
import { ContactsPage } from '@/pages/crm/customers/ContactsPage';
import { CampaignsPage } from '@/pages/crm/marketing/CampaignsPage';
import { LeadsPage } from '@/pages/crm/marketing/LeadsPage';
import { OpportunitiesPage } from '@/pages/crm/sales/OpportunitiesPage';
import { QuotationsPage } from '@/pages/crm/sales/QuotationsPage';
import { ActivitiesPage } from '@/pages/crm/sales/ActivitiesPage';
import { OrdersPage } from '@/pages/crm/orders/OrdersPage';
import { ShipmentsPage } from '@/pages/crm/orders/ShipmentsPage';
import { ProductsPage } from '@/pages/crm/inventory/ProductsPage';
import { WarehousesPage } from '@/pages/crm/inventory/WarehousesPage';
import { InventoryPage } from '@/pages/crm/inventory/InventoryPage';
import { PriceListsPage } from '@/pages/crm/inventory/PriceListsPage';
import { ContractsPage } from '@/pages/crm/finance/ContractsPage';
import { InvoicesPage } from '@/pages/crm/finance/InvoicesPage';
import { PaymentsPage } from '@/pages/crm/finance/PaymentsPage';
import { MyTasksPage } from '@/pages/crm/personal/MyTasksPage';
import { NotificationsPage } from '@/pages/crm/personal/NotificationsPage';
import { CustomerRequestsPage } from '@/pages/crm/personal/CustomerRequestsPage';
import { UsersPage } from '@/pages/crm/system/UsersPage';
import { RolesPage } from '@/pages/crm/system/RolesPage';
import { GroupsPage } from '@/pages/crm/system/GroupsPage';
import { TagsPage } from '@/pages/crm/system/TagsPage';

// System & Auth Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes (No Sidebar/Header) */}
        <Route path="/login" element={<LoginPage />} />

        {/* CRM Routes (With MainLayout) */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />

          {/* Marketing */}
          <Route path="/marketing/campaigns" element={<CampaignsPage />} />
          <Route path="/marketing/leads" element={<LeadsPage />} />

          {/* Khách hàng */}
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/customers/contacts" element={<ContactsPage />} />

          {/* Bán hàng */}
          <Route path="/sales/opportunities" element={<OpportunitiesPage />} />
          <Route path="/sales/quotations" element={<QuotationsPage />} />
          <Route path="/sales/activities" element={<ActivitiesPage />} />

          {/* Đơn hàng */}
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/shipments" element={<ShipmentsPage />} />

          {/* Kho & Sản phẩm */}
          <Route path="/inventory/products" element={<ProductsPage />} />
          <Route path="/inventory/warehouses" element={<WarehousesPage />} />
          <Route path="/inventory/stock" element={<InventoryPage />} />
          <Route path="/inventory/prices" element={<PriceListsPage />} />

          {/* Tài chính */}
          <Route path="/finance/contracts" element={<ContractsPage />} />
          <Route path="/finance/invoices" element={<InvoicesPage />} />
          <Route path="/finance/payments" element={<PaymentsPage />} />

          {/* Cá nhân */}
          <Route path="/personal/tasks" element={<MyTasksPage />} />
          <Route
            path="/personal/notifications"
            element={<NotificationsPage />}
          />
          <Route path="/personal/requests" element={<CustomerRequestsPage />} />

          {/* Hệ thống */}
          <Route path="/system/users" element={<UsersPage />} />
          <Route path="/system/roles" element={<RolesPage />} />
          <Route path="/system/groups" element={<GroupsPage />} />
          <Route path="/system/tags" element={<TagsPage />} />

          {/* Profile */}
          <Route path="/profile" element={<ProfilePage />} />

          <Route
            path="/settings"
            element={
              <div className="p-6 text-2xl font-bold">Cài đặt hệ thống</div>
            }
          />
        </Route>

        {/* Error Pages */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
