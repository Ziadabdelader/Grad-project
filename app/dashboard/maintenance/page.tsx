'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard-layout';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Wrench, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface Address {
  id: string;
  address_line1: string;
  address_line2: string;
  city: string;
  postal_code: string;
}

export default function MaintenancePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showNewAddress, setShowNewAddress] = useState(false);

  const [formData, setFormData] = useState({
    address_id: '',
    service_type: '',
    preferred_date: '',
    preferred_time: '',
    description: '',
    include_parts: false,
  });

  const [newAddress, setNewAddress] = useState({
    address_line1: '',
    address_line2: '',
    city: '',
    postal_code: '',
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    } else if (user) {
      loadAddresses();
    }
  }, [user, authLoading, router]);

  const loadAddresses = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .eq('user_id', user?.id)
      .order('is_default', { ascending: false });

    if (error) {
      toast.error('Failed to load addresses');
    } else {
      setAddresses(data || []);
      if (data && data.length > 0) {
        setFormData((prev) => ({ ...prev, address_id: data[0].id }));
      }
    }
    setLoading(false);
  };

  const saveNewAddress = async () => {
    if (!newAddress.address_line1 || !newAddress.city || !newAddress.postal_code) {
      toast.error('Please fill in all required fields');
      return;
    }

    const { data, error } = await supabase
      .from('addresses')
      .insert([{ ...newAddress, user_id: user?.id }])
      .select()
      .single();

    if (error) {
      toast.error('Failed to save address');
    } else {
      toast.success('Address saved');
      setShowNewAddress(false);
      setNewAddress({
        address_line1: '',
        address_line2: '',
        city: '',
        postal_code: '',
      });
      loadAddresses();
      if (data) {
        setFormData((prev) => ({ ...prev, address_id: data.id }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.address_id || !formData.service_type || !formData.preferred_date || !formData.preferred_time) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase
        .from('maintenance_requests')
        .insert([
          {
            user_id: user?.id,
            address_id: formData.address_id,
            service_type: formData.service_type,
            preferred_date: formData.preferred_date,
            preferred_time: formData.preferred_time,
            description: formData.description,
            include_parts: formData.include_parts,
            status: 'pending',
          },
        ]);

      if (error) throw error;

      toast.success('Maintenance request submitted successfully!');
      router.push('/dashboard/requests');
    } catch (error: any) {
      toast.error('Failed to submit request');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const serviceTypes = [
    'General Inspection',
    'Tire Replacement',
    'Brake Adjustment',
    'Wheel Alignment',
    'Battery Service',
    'Frame Repair',
    'Upholstery Repair',
    'Complete Overhaul',
  ];

  const timeSlots = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '1:00 PM - 3:00 PM',
    '3:00 PM - 5:00 PM',
  ];

  if (authLoading || loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#17a2b8]"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Book Maintenance Service</h1>
          <p className="text-lg text-slate-600">Schedule professional wheelchair maintenance at your location</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Wrench className="h-6 w-6 mr-2 text-[#0d5a7d]" />
              Service Request Form
            </CardTitle>
            <CardDescription>
              Fill in the details below to schedule your maintenance service
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Service Location</Label>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setShowNewAddress(!showNewAddress)}
                  >
                    {showNewAddress ? 'Cancel' : 'Add New Address'}
                  </Button>
                </div>

                {showNewAddress ? (
                  <Card>
                    <CardContent className="pt-6 space-y-4">
                      <div>
                        <Label htmlFor="new_address_line1">Address Line 1</Label>
                        <Input
                          id="new_address_line1"
                          value={newAddress.address_line1}
                          onChange={(e) => setNewAddress({ ...newAddress, address_line1: e.target.value })}
                          placeholder="123 Main St"
                        />
                      </div>
                      <div>
                        <Label htmlFor="new_address_line2">Address Line 2 (Optional)</Label>
                        <Input
                          id="new_address_line2"
                          value={newAddress.address_line2}
                          onChange={(e) => setNewAddress({ ...newAddress, address_line2: e.target.value })}
                          placeholder="Apt 4B"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="new_city">City</Label>
                          <Input
                            id="new_city"
                            value={newAddress.city}
                            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                            placeholder="New York"
                          />
                        </div>
                        <div>
                          <Label htmlFor="new_postal_code">Postal Code</Label>
                          <Input
                            id="new_postal_code"
                            value={newAddress.postal_code}
                            onChange={(e) => setNewAddress({ ...newAddress, postal_code: e.target.value })}
                            placeholder="10001"
                          />
                        </div>
                      </div>
                      <Button type="button" onClick={saveNewAddress} className="w-full">
                        Save Address
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Select value={formData.address_id} onValueChange={(value) => setFormData({ ...formData, address_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select service location" />
                    </SelectTrigger>
                    <SelectContent>
                      {addresses.map((address) => (
                        <SelectItem key={address.id} value={address.id}>
                          {address.address_line1}, {address.city} {address.postal_code}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>

              <div>
                <Label htmlFor="service_type">Service Type</Label>
                <Select value={formData.service_type} onValueChange={(value) => setFormData({ ...formData, service_type: value })}>
                  <SelectTrigger id="service_type">
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferred_date">Preferred Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      id="preferred_date"
                      type="date"
                      value={formData.preferred_date}
                      onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="preferred_time">Preferred Time</Label>
                  <Select value={formData.preferred_time} onValueChange={(value) => setFormData({ ...formData, preferred_time: value })}>
                    <SelectTrigger id="preferred_time">
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Service Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the maintenance needed or any specific issues..."
                  rows={4}
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <Label htmlFor="include_parts" className="text-base font-semibold">Include Parts</Label>
                  <p className="text-sm text-slate-600 mt-1">
                    Request technician to bring necessary replacement parts
                  </p>
                </div>
                <Switch
                  id="include_parts"
                  checked={formData.include_parts}
                  onCheckedChange={(checked) => setFormData({ ...formData, include_parts: checked })}
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-12 bg-[#0d5a7d] hover:bg-[#0a4660] text-lg"
              >
                {submitting ? 'Submitting...' : 'Submit Service Request'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
