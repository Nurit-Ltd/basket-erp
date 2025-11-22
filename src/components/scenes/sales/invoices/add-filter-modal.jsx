'use client';

import { useState } from 'react';
import { Settings, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { AdvanceFilterIcon, CustomizeViewIcon } from '@/components/shared/svg';

const invoiceStatuses = [
  { id: 'draft', label: 'Draft', color: 'bg-blue-500' },
  { id: 'sent', label: 'Sent', color: 'bg-green-500' },
  { id: 'viewed', label: 'Viewed', color: 'bg-yellow-500' },
  { id: 'cancelled', label: 'Cancelled', color: 'bg-red-500' },
  { id: 'credit-note', label: 'Credit Note Issued', color: 'bg-pink-500' },
];

const filterCategories = [
  { id: 'invoice-status', label: 'Invoice Status' },
  { id: 'payment-status', label: 'Payment Status' },
  { id: 'customer', label: 'Customer' },
  { id: 'date-range', label: 'Date Range' },
  { id: 'invoice-number', label: 'Invoice Number' },
  { id: 'invoice-type', label: 'Invoice Type' },
  { id: 'saved-filters', label: 'Saved Filters' },
];

export default function AddFiltersPage() {
  const [activeTab, setActiveTab] = useState('basic');
  const [expandedCategory, setExpandedCategory] = useState('invoice-status');
  const [selectedStatuses, setSelectedStatuses] = useState([]);

  const toggleStatus = (statusId) => {
    setSelectedStatuses((prev) =>
      prev.includes(statusId)
        ? prev.filter((id) => id !== statusId)
        : [...prev, statusId]
    );
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  const clearFilters = () => {
    setSelectedStatuses([]);
  };

  const applyFilters = () => {
    // Apply filters logic here
    console.log('Applying filters:', selectedStatuses);
  };

  return (
    <div className="w-[480px] bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 pb-15 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Filter</h2>
        <Button 
          variant="ghost" 
          className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 text-sm font-medium"
          onClick={() => setActiveTab('advanced')}
        >
          <AdvanceFilterIcon className=" h-4 w-4 text-purple-700" />
          Advanced Filter
        </Button>
      </div>

      {/* Content */}
      <div className="flex">
        {/* Left Panel - Categories */}
        <div className="w-60 border-r border-gray-200">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full gap-0 -mt-9">
            <TabsList className="w-full justify-start rounded-none border-b border-gray-200 bg-transparent p-0">
              {['basic', 'financial', 'location', 'operational'].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-none border-l-0 border-r-0 border-t-0 shadow-none data-[state=active]:shadow-none border-b-2 border-transparent px-4 py-3 text-sm font-medium text-neutral-700 data-[state=active]:border-purple-600 data-[state=active]:text-neutral-1100 hover:text-neutral-1100"
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="basic" className="mt-0">
              <div>
                {filterCategories.map((category) => (
                  <Button
                    key={category.id}
                    onClick={() => toggleCategory(category.id)}
                    className={cn(
                      "flex w-full items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors",
                      expandedCategory === category.id && "bg-neutral-100 ml-2 text-purple-700 font-medium"
                    )}
                  >
                    <span>{category.label}</span>
                    <ChevronRight
                      className={cn(
                        'h-4 w-4 text-neutral-1100 transition-transform',
                        expandedCategory === category.id && ' text-purple-600'
                      )}
                    />
                  </Button>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="financial" className="mt-0 p-4">
              <p className="text-sm text-gray-500">Financial filters will be displayed here</p>
            </TabsContent>

            <TabsContent value="location" className="mt-0 p-4">
              <p className="text-sm text-gray-500">Location filters will be displayed here</p>
            </TabsContent>

            <TabsContent value="operational" className="mt-0 p-4">
              <p className="text-sm text-gray-500">Operational filters will be displayed here</p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Filter Options */}
        <div className="flex-1 bg-gray-50">
          {expandedCategory === 'invoice-status' && (
            <div className="p-4">
              
              <div className="space-y-3">
                {invoiceStatuses.map((status) => (
                  <div key={status.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={status.id}
                      checked={selectedStatuses.includes(status.id)}
                      onChange={() => toggleStatus(status.id)}
                      className="h-4 w-4 border-neutral-450"
                    />
                    <Label
                      htmlFor={status.id}
                      className="flex flex-1 cursor-pointer items-center gap-3 text-sm"
                    >
                      <span className="text-gray-700">{status.label}</span>
                      <div className={cn('h-2.5 w-2.5 rounded-xs', status.color)} />
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!expandedCategory && (
            <div className="flex h-full items-center justify-center text-gray-400">
              <p className="text-sm">Select a filter category to view options</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-2 border-t border-gray-200">
        <Button
          variant="ghost"
          onClick={clearFilters}
          className="text-red-600 hover:bg-red-50 hover:text-red-700 text-sm font-medium"
        >
          <X className="h-4 w-4" />
          Clear Filter
        </Button>
        <Button 
          className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-6"
          onClick={applyFilters}
        >
          Apply Filter
        </Button>
      </div>
    </div>
  );
}
