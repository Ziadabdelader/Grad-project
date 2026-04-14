'use client';

import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, Wrench, Package, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard-layout';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#17a2b8]"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Welcome to ETAHA</h1>
          <p className="text-lg text-slate-600">Choose a service to get started</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link href="/dashboard/parts">
            <Card className="border-2 border-[#17a2b8] hover:shadow-xl transition-all hover:scale-105 cursor-pointer h-full">
              <CardHeader>
                <div className="w-16 h-16 bg-[#17a2b8] rounded-lg flex items-center justify-center mb-4">
                  <ShoppingCart className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Order Parts</CardTitle>
                <CardDescription className="text-base">
                  Browse our catalog and order wheelchair parts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-[#17a2b8] hover:bg-[#138f9e]">
                  Browse Catalog
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/maintenance">
            <Card className="border-2 border-[#0d5a7d] hover:shadow-xl transition-all hover:scale-105 cursor-pointer h-full">
              <CardHeader>
                <div className="w-16 h-16 bg-[#0d5a7d] rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Maintenance Service</CardTitle>
                <CardDescription className="text-base">
                  Schedule professional wheelchair maintenance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full bg-[#0d5a7d] hover:bg-[#0a4660]">
                  Book Service
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/dashboard/orders">
            <Card className="hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                    <Package className="h-6 w-6 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-slate-900">Order History</h3>
                    <p className="text-sm text-slate-600">View your past orders</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/requests">
            <Card className="hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                    <ClipboardList className="h-6 w-6 text-slate-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-slate-900">Service Requests</h3>
                    <p className="text-sm text-slate-600">Track maintenance requests</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
