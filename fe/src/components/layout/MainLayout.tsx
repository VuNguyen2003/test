import React, { useState, useEffect } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  LayoutDashboard,
  Users,
  Bell,
  Search,
  Megaphone,
  UserPlus,
  Contact,
  TrendingUp,
  FileText,
  Calendar,
  ShoppingCart,
  Truck,
  Package,
  Warehouse,
  Database,
  Tag,
  FileCheck,
  Receipt,
  CreditCard,
  CheckSquare,
  MessageSquare,
  User,
  Shield,
  Users2,
  Hash,
  Settings,
  LogOut,
  ChevronDown,
  Calculator,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: any;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const routeMap: Record<string, string> = {
  marketing: 'Marketing',
  campaigns: 'Chiến dịch',
  leads: 'Tiềm năng',
  customers: 'Khách hàng',
  contacts: 'Người liên hệ',
  sales: 'Bán hàng',
  opportunities: 'Cơ hội',
  quotations: 'Báo giá',
  activities: 'Hoạt động',
  orders: 'Đơn hàng',
  shipments: 'Giao hàng',
  inventory: 'Kho & Sản phẩm',
  products: 'Sản phẩm',
  warehouses: 'Kho hàng',
  stock: 'Tồn kho',
  prices: 'Bảng giá',
  finance: 'Tài chính',
  contracts: 'Hợp đồng',
  invoices: 'Hóa đơn',
  payments: 'Thanh toán',
  personal: 'Cá nhân',
  tasks: 'Công việc',
  notifications: 'Thông báo',
  requests: 'Yêu cầu khách',
  system: 'Hệ thống',
  users: 'Người dùng',
  roles: 'Quyền hạn',
  groups: 'Nhóm / Team',
  tags: 'Nhãn (Tags)',
  profile: 'Hồ sơ cá nhân',
};

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSearch, setOpenSearch] = useState(false);

  // Listen for Ctrl+K shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpenSearch((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const navigation: NavGroup[] = [
    {
      title: 'Tổng quan',
      items: [{ name: 'Bảng điều khiển', href: '/', icon: LayoutDashboard }],
    },
    {
      title: 'Marketing',
      items: [
        { name: 'Chiến dịch', href: '/marketing/campaigns', icon: Megaphone },
        { name: 'Tiềm năng', href: '/marketing/leads', icon: UserPlus },
      ],
    },
    {
      title: 'Khách hàng',
      items: [
        { name: 'Khách hàng', href: '/customers', icon: Users },
        { name: 'Người liên hệ', href: '/customers/contacts', icon: Contact },
      ],
    },
    {
      title: 'Bán hàng',
      items: [
        { name: 'Cơ hội', href: '/sales/opportunities', icon: TrendingUp },
        { name: 'Báo giá', href: '/sales/quotations', icon: FileText },
        { name: 'Hoạt động', href: '/sales/activities', icon: Calendar },
      ],
    },
    {
      title: 'Đơn hàng',
      items: [
        { name: 'Đơn hàng', href: '/orders', icon: ShoppingCart },
        { name: 'Giao hàng', href: '/orders/shipments', icon: Truck },
      ],
    },
    {
      title: 'Kho & Sản phẩm',
      items: [
        { name: 'Sản phẩm', href: '/inventory/products', icon: Package },
        { name: 'Kho hàng', href: '/inventory/warehouses', icon: Warehouse },
        { name: 'Tồn kho', href: '/inventory/stock', icon: Database },
        { name: 'Bảng giá', href: '/inventory/prices', icon: Tag },
      ],
    },
    {
      title: 'Tài chính',
      items: [
        { name: 'Hợp đồng', href: '/finance/contracts', icon: FileCheck },
        { name: 'Hóa đơn', href: '/finance/invoices', icon: Receipt },
        { name: 'Thanh toán', href: '/finance/payments', icon: CreditCard },
      ],
    },
    {
      title: 'Cá nhân',
      items: [
        { name: 'Công việc', href: '/personal/tasks', icon: CheckSquare },
        { name: 'Thông báo', href: '/personal/notifications', icon: Bell },
        {
          name: 'Yêu cầu khách',
          href: '/personal/requests',
          icon: MessageSquare,
        },
      ],
    },
    {
      title: 'Hệ thống',
      items: [
        { name: 'Người dùng', href: '/system/users', icon: User },
        { name: 'Quyền hạn', href: '/system/roles', icon: Shield },
        { name: 'Nhóm / Team', href: '/system/groups', icon: Users2 },
        { name: 'Nhãn (Tags)', href: '/system/tags', icon: Hash },
      ],
    },
  ];

  const pathSegments = location.pathname.split('/').filter(Boolean);

  return (
    <div className="flex h-screen w-full">
      <Sidebar collapsible="icon">
        <SidebarHeader className="border-b h-16 flex items-center px-4">
          <div className="flex items-center gap-2 font-bold text-xl overflow-hidden truncate">
            <div className="min-w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground">
              H
            </div>
            <span className="group-data-[collapsible=icon]:hidden font-bold">
              HolaGroup CRM
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          {navigation.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <SidebarMenuItem key={item.name}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={item.name}
                        >
                          <Link to={item.href}>
                            <item.icon />
                            <span>{item.name}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>

      <SidebarInset className="flex flex-col flex-1">
        <header className="flex h-16 shrink-0 items-center justify-between border-b px-6 bg-white dark:bg-slate-900 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="-ml-1" />
            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-2" />

            <Breadcrumb className="hidden sm:block">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="flex items-center gap-1">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span>HolaCRM</span>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {pathSegments.map((segment, index) => {
                  const isLast = index === pathSegments.length - 1;
                  const label = routeMap[segment] || segment;

                  return (
                    <React.Fragment key={segment}>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        {isLast ? (
                          <BreadcrumbPage>{label}</BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink
                            href={`/${pathSegments.slice(0, index + 1).join('/')}`}
                          >
                            {label}
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                    </React.Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              onClick={() => setOpenSearch(true)}
            >
              <Search className="h-5 w-5" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative h-10 w-10 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                >
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute top-1 right-1 h-4 w-4 flex items-center justify-center p-0 bg-red-500 hover:bg-red-600 border-2 border-white dark:border-slate-900 text-[10px]">
                    3
                  </Badge>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80" align="end" sideOffset={8}>
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Thông báo</span>
                  <Badge variant="secondary" className="font-normal text-xs">
                    Mới nhất
                  </Badge>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="max-h-[300px] overflow-y-auto">
                  <DropdownMenuItem className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                    <div className="flex items-center gap-2 w-full">
                      <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                      <span className="font-semibold text-sm">
                        Khách hàng mới đăng ký
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      Nguyễn Văn A vừa đăng ký từ chiến dịch Marketing Quý 2.
                    </p>
                    <span className="text-[10px] text-muted-foreground mt-1">
                      2 phút trước
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="mx-0" />
                  <DropdownMenuItem className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                    <div className="flex items-center gap-2 w-full">
                      <div className="h-2 w-2 rounded-full bg-green-500 shrink-0" />
                      <span className="font-semibold text-sm">
                        Đơn hàng đã hoàn thành
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      Đơn hàng #12345 đã được giao thành công tới khách hàng.
                    </p>
                    <span className="text-[10px] text-muted-foreground mt-1">
                      1 giờ trước
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="mx-0" />
                  <DropdownMenuItem className="flex flex-col items-start gap-1 p-3 cursor-pointer">
                    <div className="flex items-center gap-2 w-full">
                      <div className="h-2 w-2 rounded-full bg-slate-300 shrink-0" />
                      <span className="font-semibold text-sm">
                        Cập nhật hệ thống
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      Hệ thống sẽ bảo trì vào lúc 24:00 tối nay.
                    </p>
                    <span className="text-[10px] text-muted-foreground mt-1">
                      5 giờ trước
                    </span>
                  </DropdownMenuItem>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="w-full justify-center text-primary font-medium cursor-pointer p-2 hover:bg-primary/5">
                  <Link
                    to="/personal/notifications"
                    className="w-full text-center"
                  >
                    Xem tất cả thông báo
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 px-2 h-12 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors rounded-lg"
                >
                  <Avatar className="h-9 w-9 border border-slate-200 dark:border-slate-700">
                    <AvatarImage src="" alt="Thanh Dai" />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      TD
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden lg:block leading-tight">
                    <p className="text-sm font-semibold">Thanh Dai</p>
                    <p className="text-xs text-muted-foreground">
                      Quản trị viên
                    </p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground hidden lg:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" sideOffset={8}>
                <DropdownMenuLabel>Tài khoản của tôi</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer w-full">
                      <User className="mr-2 h-4 w-4" />
                      <span>Hồ sơ cá nhân</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/settings" className="cursor-pointer w-full">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Cài đặt hệ thống</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  asChild
                  className="text-red-600 focus:text-red-600 cursor-pointer"
                >
                  <Link to="/login" className="w-full h-full flex items-center">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Đăng xuất</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Global Command Menu (Search) */}
        <CommandDialog open={openSearch} onOpenChange={setOpenSearch}>
          <CommandInput placeholder="Tìm nhanh tính năng, khách hàng, đơn hàng... (Ctrl + K)" />
          <CommandList>
            <CommandEmpty>Không tìm thấy kết quả nào.</CommandEmpty>

            {navigation.map((group) => (
              <CommandGroup key={group.title} heading={group.title}>
                {group.items.map((item) => (
                  <CommandItem
                    key={item.href}
                    onSelect={() => {
                      navigate(item.href);
                      setOpenSearch(false);
                    }}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    <span>{item.name}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}

            <CommandSeparator />
            <CommandGroup heading="Tác vụ nhanh">
              <CommandItem
                onSelect={() => {
                  navigate('/profile');
                  setOpenSearch(false);
                }}
              >
                <User className="mr-2 h-4 w-4" />
                <span>Hồ sơ cá nhân</span>
              </CommandItem>
              <CommandItem>
                <Calculator className="mr-2 h-4 w-4" />
                <span>Mở máy tính</span>
              </CommandItem>
              <CommandItem className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Đăng xuất</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>

        <div className="flex-1 overflow-auto bg-slate-50/50 dark:bg-slate-950/50">
          <Outlet />
        </div>
      </SidebarInset>
    </div>
  );
}
