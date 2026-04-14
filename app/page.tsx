'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Wrench, Package, Users, Star, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <Image src="/image.png" alt="ETAHA Logo" width={60} height={60} />
              <span className="text-2xl font-bold text-[#0d5a7d]">ETAHA</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="ghost" className="text-slate-700 hover:text-[#0d5a7d]">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-[#17a2b8] hover:bg-[#138f9e]">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Your Wheelchair Parts &<br />
            <span className="text-[#17a2b8]">Maintenance Partner</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Quality wheelchair parts and professional maintenance services delivered right to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-[#17a2b8] hover:bg-[#138f9e] text-lg h-14 px-8">
                Order Parts Now
                <ShoppingCart className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="border-2 border-[#0d5a7d] text-[#0d5a7d] hover:bg-[#0d5a7d] hover:text-white text-lg h-14 px-8">
                Book Maintenance
                <Wrench className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
            Why Choose ETAHA?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-8 text-center">
                <div className="bg-[#17a2b8] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Quality Parts</h3>
                <p className="text-slate-600">
                  Premium wheelchair parts from trusted manufacturers with guaranteed compatibility.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-8 text-center">
                <div className="bg-[#0d5a7d] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Expert Service</h3>
                <p className="text-slate-600">
                  Certified technicians providing professional maintenance at your convenience.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-8 text-center">
                <div className="bg-[#17a2b8] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">Fast Delivery</h3>
                <p className="text-slate-600">
                  Quick turnaround times with same-day service options available.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-[#17a2b8] hover:shadow-xl transition-shadow overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#17a2b8] p-3 rounded-lg">
                    <ShoppingCart className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Order Parts</h3>
                    <ul className="space-y-2 text-slate-600 mb-6">
                      <li className="flex items-start">
                        <Star className="h-5 w-5 text-[#17a2b8] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Browse our extensive catalog of wheelchair parts</span>
                      </li>
                      <li className="flex items-start">
                        <Star className="h-5 w-5 text-[#17a2b8] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Add items to cart and checkout securely</span>
                      </li>
                      <li className="flex items-start">
                        <Star className="h-5 w-5 text-[#17a2b8] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Track your order status in real-time</span>
                      </li>
                    </ul>
                    <Link href="/register">
                      <Button className="bg-[#17a2b8] hover:bg-[#138f9e] w-full">
                        Start Shopping
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#0d5a7d] hover:shadow-xl transition-shadow overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#0d5a7d] p-3 rounded-lg">
                    <Wrench className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">Maintenance Service</h3>
                    <ul className="space-y-2 text-slate-600 mb-6">
                      <li className="flex items-start">
                        <Star className="h-5 w-5 text-[#0d5a7d] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Schedule professional wheelchair maintenance</span>
                      </li>
                      <li className="flex items-start">
                        <Star className="h-5 w-5 text-[#0d5a7d] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Technicians can bring required parts</span>
                      </li>
                      <li className="flex items-start">
                        <Star className="h-5 w-5 text-[#0d5a7d] mr-2 mt-0.5 flex-shrink-0" />
                        <span>Flexible scheduling at your location</span>
                      </li>
                    </ul>
                    <Link href="/register">
                      <Button className="bg-[#0d5a7d] hover:bg-[#0a4660] w-full">
                        Book Service
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Image src="/image.png" alt="ETAHA Logo" width={80} height={80} />
          </div>
          <h3 className="text-2xl font-bold mb-4">ETAHA</h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">
            Your trusted partner for wheelchair parts and maintenance services.
          </p>
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} ETAHA. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
