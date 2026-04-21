import 'dotenv/config';
import prisma, { pool } from '../src/config/prisma';
import {
  PermissionResource,
  PermissionAction,
  LeadSource,
  CustomerType,
  Priority,
  OpportunityStage,
  PaymentMethod,
} from '@prisma/client';

// Định nghĩa kiểu dữ liệu cho Sales User để tránh lỗi any[]
type SeedSalesUser = {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  groupId: number;
};

async function main() {
  console.log('🚀 Bắt đầu seed trọn bộ 8 Phase nghiệp vụ (Idempotent Mode)...');

  // Dùng chung một mật khẩu đã hash (ví dụ: '123456' hash bằng bcrypt)
  const defaultPassword =
    '$2b$10$X72.M6A4Oqf./.B1y.X9v.r5L.b2Y4qQ9M7V5H9/R5Y5.U9Y.U9Y.';

  // =========================================================================
  // PHASE 1: Auth & System (Role, Permission, User, Group)
  // =========================================================================
  console.log('Phase 1: Seeding Quyền, Vai trò và Người dùng...');

  // 1. Tạo Permissions
  const resources = Object.values(PermissionResource);
  const actions = Object.values(PermissionAction);
  const permissionData = [];

  for (const resource of resources) {
    for (const action of actions) {
      permissionData.push({
        resource,
        action,
        description: `Quyền ${action} trên ${resource}`,
      });
    }
  }
  await prisma.permission.createMany({
    data: permissionData,
    skipDuplicates: true,
  });
  const allPermissions = await prisma.permission.findMany();

  // 2. Tạo Roles
  let adminRole = await prisma.role.findFirst({ where: { roleName: 'Admin' } });
  if (!adminRole) {
    adminRole = await prisma.role.create({
      data: { roleName: 'Admin', description: 'Quản trị viên toàn quyền' },
    });
  }

  let salesRole = await prisma.role.findFirst({ where: { roleName: 'Sales' } });
  if (!salesRole) {
    salesRole = await prisma.role.create({
      data: { roleName: 'Sales', description: 'Nhân viên kinh doanh' },
    });
  }

  // Gán full quyền cho Admin
  const adminRolePermissions = allPermissions.map((p) => ({
    roleId: adminRole!.roleId,
    permissionId: p.permissionId,
  }));
  await prisma.rolePermission.createMany({
    data: adminRolePermissions,
    skipDuplicates: true,
  });

  // 3. Tạo Group
  let groupA = await prisma.group.findFirst({ where: { name: 'Team Sales North' } });
  if (!groupA) {
    groupA = await prisma.group.create({
      data: { name: 'Team Sales North', description: 'Khu vực miền Bắc' },
    });
  }

  let groupB = await prisma.group.findFirst({ where: { name: 'Team Sales South' } });
  if (!groupB) {
    groupB = await prisma.group.create({
      data: { name: 'Team Sales South', description: 'Khu vực miền Nam' },
    });
  }

  // 4. Tạo Users
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@holagroup.com' },
    update: {},
    create: {
      firstName: 'System',
      lastName: 'Admin',
      email: 'admin@holagroup.com',
      password: defaultPassword,
      roleId: adminRole.roleId,
    },
  });

  const salesUsers: SeedSalesUser[] = [];
  for (let i = 1; i <= 4; i++) {
    const groupId = i <= 2 ? groupA.groupId : groupB.groupId;
    const email = `sales${i}@holagroup.com`;
    const user = await prisma.user.upsert({
      where: { email },
      update: { roleId: salesRole.roleId },
      create: {
        firstName: 'Sales',
        lastName: `0${i}`,
        email,
        password: defaultPassword,
        roleId: salesRole.roleId,
        members: { create: [{ groupId: groupId }] },
      },
    });
    salesUsers.push({
      userId: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      groupId,
    });
  }

  // =========================================================================
  // PHASE 2: Product & Inventory
  // =========================================================================
  console.log('Phase 2: Seeding Danh mục, Sản phẩm và Kho...');

  let category = await prisma.category.findFirst({ where: { categoryName: 'Phần mềm CRM' } });
  if (!category) {
    category = await prisma.category.create({
      data: { categoryName: 'Phần mềm CRM' },
    });
  }

  let warehouse = await prisma.warehouse.findFirst({ where: { name: 'Kho Digital' } });
  if (!warehouse) {
    warehouse = await prisma.warehouse.create({
      data: { name: 'Kho Digital', address: 'Cloud' },
    });
  }

  for (let i = 0; i < 5; i++) {
    const sku = `CRM-PKG-00${i + 1}`;
    await prisma.product.upsert({
      where: { sku },
      update: { categoryId: category.categoryId },
      create: {
        sku,
        productName: `Gói dịch vụ CRM mức ${i + 1}`,
        salePrice: (i + 1) * 5000000,
        categoryId: category.categoryId,
        description: 'Giải pháp phần mềm toàn diện',
      },
    });
  }
  const products = await prisma.product.findMany({ take: 5 });

  // Nhập kho
  for (const p of products) {
    await prisma.inventory.upsert({
      where: { productId_warehouseId: { productId: p.productId, warehouseId: warehouse.warehouseId } },
      update: {},
      create: { productId: p.productId, warehouseId: warehouse.warehouseId, quantity: 100 },
    });
  }

  // =========================================================================
  // PHASE 3: Lead & Campaign
  // =========================================================================
  console.log('Phase 3: Seeding Chiến dịch và Lead...');

  let campaign = await prisma.campaign.findFirst({ where: { name: 'Chiến dịch Mùa Hè 2026' } });
  if (!campaign) {
    campaign = await prisma.campaign.create({
      data: {
        name: 'Chiến dịch Mùa Hè 2026',
        source: LeadSource.social_media,
        budget: 10000000,
      },
    });
  }

  const leadCount = await prisma.lead.count();
  if (leadCount < 5) {
    const leadsData = Array.from({ length: 5 }).map((_, i) => {
      const randomSales = salesUsers[i % salesUsers.length];
      return {
        fullName: `Khách hàng tiềm năng ${i + 1}`,
        email: `lead${i + 1}@example.com`,
        phone: `09000000${i.toString().padStart(2, '0')}`,
        campaignId: campaign!.campaignId,
        assignedTo: randomSales.userId,
        ownedBy: randomSales.userId,
        teamId: randomSales.groupId,
      };
    });
    await prisma.lead.createMany({ data: leadsData });
  }

  // =========================================================================
  // PHASE 4: Customer Management
  // =========================================================================
  console.log('Phase 4: Seeding Khách hàng và Người liên hệ...');

  for (let i = 0; i < 3; i++) {
    const email = `contact@company${i + 1}.com`;
    await prisma.customer.upsert({
      where: { email },
      update: {},
      create: {
        firstName: `Khách hàng`,
        lastName: `Doanh nghiệp ${i + 1}`,
        email,
        type: CustomerType.company,
        teamId: groupA.groupId,
      },
    });
  }
  const customers = await prisma.customer.findMany({ take: 3 });

  for (const [i, c] of customers.entries()) {
    const existingContact = await prisma.contactPerson.findFirst({ where: { customerId: c.customerId } });
    if (!existingContact) {
      await prisma.contactPerson.create({
        data: {
          customerId: c.customerId,
          fullName: `Người đại diện ${i + 1}`,
          phone: `08000000${i}`,
          isPrimary: true,
        },
      });
    }
  }

  // =========================================================================
  // PHASE 5: Sales Pipeline (Opportunity & Quotation)
  // =========================================================================
  console.log('Phase 5: Seeding Cơ hội và Báo giá...');

  for (const [i, c] of customers.entries()) {
    const existingOpp = await prisma.opportunity.findFirst({ where: { customerId: c.customerId } });
    if (!existingOpp) {
      const randomSales = salesUsers[i % salesUsers.length];
      await prisma.opportunity.create({
        data: {
          name: `Cơ hội triển khai CRM cho ${c.lastName}`,
          customerId: c.customerId,
          stage: OpportunityStage.proposal,
          priority: Priority.high,
          value: 50000000,
          assignedTo: randomSales.userId,
          ownedBy: randomSales.userId,
          teamId: randomSales.groupId,
        },
      });
    }
  }
  const opportunities = await prisma.opportunity.findMany({ take: 1 });

  // Tạo báo giá
  if (opportunities.length > 0) {
    const quotationCode = 'Q-2026-001';
    await prisma.quotation.upsert({
      where: { quotationCode },
      update: {},
      create: {
        quotationCode,
        totalAmount: 50000000,
        customerId: customers[0].customerId,
        opportunityId: opportunities[0].opportunityId,
        createdBy: adminUser.userId,
        quotationItems: {
          create: [{ productId: products[0].productId, quantity: 1, unitPrice: 50000000 }]
        }
      }
    });
  }
  const quotations = await prisma.quotation.findMany({ where: { quotationCode: 'Q-2026-001' } });

  // =========================================================================
  // PHASE 6 & 7: Order & Finance (Fulfillment, Invoice, Payment)
  // =========================================================================
  console.log('Phase 6 & 7: Seeding Đơn hàng, Hợp đồng và Hóa đơn...');

  if (quotations.length > 0) {
    const orderCode = 'ORD-2026-001';
    const order = await prisma.order.upsert({
      where: { orderCode },
      update: {},
      create: {
        orderCode,
        totalAmount: 50000000,
        customerId: customers[0].customerId,
        quotationId: quotations[0].quotationId,
        createdBy: adminUser.userId,
        orderItems: {
          create: [{ productId: products[0].productId, quantity: 1, unitPrice: 50000000 }]
        }
      }
    });

    const contractCode = 'HD-2026-001';
    await prisma.contract.upsert({
      where: { contractCode },
      update: {},
      create: {
        contractCode,
        value: 50000000,
        customerId: customers[0].customerId,
        createdBy: adminUser.userId
      }
    });

    const invoiceCode = 'INV-2026-001';
    const existingInvoice = await prisma.invoice.findUnique({ where: { invoiceCode } });
    if (!existingInvoice) {
      const invoice = await prisma.invoice.create({
        data: {
          invoiceCode,
          totalAmount: 50000000,
          orderId: order.orderId
        }
      });

      await prisma.payment.create({
        data: {
          amount: 25000000,
          paymentMethod: PaymentMethod.bank_transfer,
          paymentDate: new Date(),
          invoiceId: invoice.invoiceId
        }
      });
    }
  }

  // =========================================================================
  // PHASE 8: Supporting Features (Tags)
  // =========================================================================
  console.log('Phase 8: Seeding Tags...');

  await prisma.tag.createMany({
    data: [
      { name: 'VIP', color: '#FFD700' },
      { name: 'Khách quen', color: '#00FF00' },
    ],
    skipDuplicates: true
  });

  console.log('✅ Seed dữ liệu TRỌN BỘ 8 PHASE thành công và an toàn!');
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed dữ liệu:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });