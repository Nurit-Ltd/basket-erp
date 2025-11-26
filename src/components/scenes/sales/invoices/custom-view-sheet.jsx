'use client';

import { useState } from 'react';
import { X, Search, GripVertical, Plus, Trash2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const CustomViewSheet = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [saveAsPreset, setSaveAsPreset] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [shareWith, setShareWith] = useState('selected');
  const [conditionType, setConditionType] = useState('custom');

  const [availableColumns, setAvailableColumns] = useState([
    { id: 'order-number', label: 'Order Number', enabled: false },
    { id: 'adjustments', label: 'Adjustments', enabled: false },
    { id: 'billing-address', label: 'Billing Address', enabled: false },
    { id: 'company-name', label: 'Company Name', enabled: false },
    { id: 'country', label: 'Country', enabled: false },
    { id: 'created-by', label: 'Created By', enabled: false },
  ]);

  const [selectedColumns, setSelectedColumns] = useState([
    { id: 'invoice-id', label: 'Invoice ID', enabled: false, locked: true },
    { id: 'customer', label: 'Customer', enabled: true },
    { id: 'date-issued', label: 'Date Issued', enabled: false, locked: true },
    { id: 'due-date', label: 'Due Date', enabled: true },
    { id: 'status', label: 'Status', enabled: false, locked: true },
    { id: 'payment-mode', label: 'Payment Mode', enabled: true },
  ]);

  const [selectedUsers, setSelectedUsers] = useState([
    { id: '1', name: 'Me', avatar: '👤' },
    { id: '2', name: 'Martin Torff', avatar: '👤' },
    { id: '3', name: 'Roger Passaquindici Arcand', avatar: '👤' },
  ]);

  const toggleColumn = (columnId, isAvailable) => {
    if (isAvailable) {
      const column = availableColumns.find(c => c.id === columnId);
      if (column) {
        setAvailableColumns(availableColumns.filter(c => c.id !== columnId));
        setSelectedColumns([...selectedColumns, { ...column, enabled: false }]);
      }
    } else {
      const column = selectedColumns.find(c => c.id === columnId);
      if (column && !column.locked) {
        setSelectedColumns(selectedColumns.filter(c => c.id !== columnId));
        setAvailableColumns([...availableColumns, { ...column, enabled: false }]);
      }
    }
  };

  const toggleColumnEnabled = columnId => {
    setSelectedColumns(
      selectedColumns.map(col =>
        col.id === columnId ? { ...col, enabled: !col.enabled } : col
      )
    );
  };

  const removeUser = userId => {
    setSelectedUsers(selectedUsers.filter(u => u.id !== userId));
  };

  const filteredAvailableColumns = availableColumns.filter(col =>
    col.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className=" w-full h-200 overflow-auto bg-white rounded-lg shadow-sm">
      <div className="flex items-center justify-between p-6 border-b">
        <h2 className="text-xl font-semibold text-gray-900">View Customization</h2>
        
      </div>

      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            
            {/* Columns Section */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Table columns preferences</h3>
              <p className="text-sm text-gray-500 mb-4">
                Show only the columns you need. Toggle them on/off and rearrange by dragging.
              </p>

              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                
                {/* Available Columns */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Available Columns</h4>
                  <div className="border rounded-lg divide-y bg-gray-50">
                    {filteredAvailableColumns.map(column => (
                      <div
                        key={column.id}
                        className="flex items-center justify-between p-3 hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-sm text-gray-700">{column.label}</span>
                        <Switch
                          checked={false}
                          onCheckedChange={() => toggleColumn(column.id, true)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Columns */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">Selected Columns</h4>
                  <div className="border rounded-lg divide-y bg-white">
                    {selectedColumns.map(column => (
                      <div
                        key={column.id}
                        className="flex items-center justify-between p-3 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                          <span className="text-sm text-gray-700">{column.label}</span>
                          {column.locked && <span className="text-gray-400">🔒</span>}
                        </div>
                        <Switch
                          checked={column.enabled}
                          onCheckedChange={() => toggleColumnEnabled(column.id)}
                          disabled={column.locked}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Condition Section */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Define condition</h3>
              <p className="text-sm text-gray-500 mb-4">
                Create your own filter rules for this custom view, or reuse a preset.
              </p>

              <div className="border rounded-lg p-4 bg-gray-50">
                <RadioGroup
                  value={conditionType}
                  onValueChange={value => setConditionType(value)}
                  className="flex gap-6 mb-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="custom" id="custom" />
                    <Label htmlFor="custom" className="text-sm font-medium cursor-pointer">
                      Custom Condition
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="preset" id="preset" />
                    <Label htmlFor="preset" className="text-sm font-medium cursor-pointer">
                      Select From Preset
                    </Label>
                  </div>
                </RadioGroup>

                <div className="flex items-center gap-2 mb-4">
                  <GripVertical className="h-4 w-4 text-gray-400" />
                  <span className="w-8 text-sm text-gray-600">1</span>

                  <Select>
                    <SelectTrigger className="flex-1 bg-white">
                      <SelectValue placeholder="Select Field" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Customer</SelectItem>
                      <SelectItem value="status">Status</SelectItem>
                      <SelectItem value="amount">Amount</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="flex-1 bg-white">
                      <SelectValue placeholder="Select Comparator" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equals">Equals</SelectItem>
                      <SelectItem value="contains">Contains</SelectItem>
                      <SelectItem value="greater">Greater than</SelectItem>
                    </SelectContent>
                  </Select>

                  <Input type="text" className="flex-2 bg-white" />

                  <Button size="icon" variant="ghost" className="text-green-600 hover:text-green-700">
                    <Plus className="h-4 w-4" />
                  </Button>

                  <Button size="icon" variant="ghost" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <Button variant="link" className="text-indigo-600 p-0 h-auto font-normal text-sm">
                  + Add Condition
                </Button>

                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Condition Pattern</span>
                    <Button variant="ghost" size="sm" className="h-6 text-gray-400">
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Save As Preset Section */}
          <div className="space-y-6">
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start gap-3 mb-4">
                <Checkbox
                  id="save-preset"
                  checked={saveAsPreset}
                  onCheckedChange={checked => setSaveAsPreset(checked)}
                  className="mt-1"
                />
                <div>
                  <Label htmlFor="save-preset" className="text-sm font-semibold text-gray-900 cursor-pointer">
                    Save view as preset
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Give your custom view a name to save it.
                  </p>
                </div>
              </div>

              {saveAsPreset && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="preset-name" className="text-sm font-medium text-gray-700">
                      Preset Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="preset-name"
                      type="text"
                      value={presetName}
                      onChange={e => setPresetName(e.target.value)}
                      className="mt-1 bg-white"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700">
                      Share With <span className="text-red-500">*</span>
                    </Label>

                    <RadioGroup
                      value={shareWith}
                      onValueChange={value => setShareWith(value)}
                      className="mt-2 space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="me" id="only-me" />
                        <Label htmlFor="only-me" className="text-sm cursor-pointer">Only Me</Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="everyone" id="everyone" />
                        <Label htmlFor="everyone" className="text-sm cursor-pointer">Everyone</Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="selected" id="selected-users" />
                        <Label htmlFor="selected-users" className="text-sm cursor-pointer">Selected Users</Label>
                      </div>
                    </RadioGroup>

                    {shareWith === 'selected' && (
                      <div className="mt-3 space-y-2">
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            type="text"
                            placeholder="Search user by name, email or phone number"
                            className="pl-10 bg-white"
                          />
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {selectedUsers.map(user => (
                            <div
                              key={user.id}
                              className="flex items-center gap-2 bg-white border rounded-full pl-2 pr-1 py-1"
                            >
                              <span className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-xs">
                                {user.avatar}
                              </span>

                              <span className="text-sm text-gray-700">{user.name}</span>

                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => removeUser(user.id)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between p-6 border-t bg-gray-50">
        <Button variant="link" className="text-red-600 p-0 h-auto font-normal">
          <X className="h-4 w-4 mr-1" />
          Clear Changes
        </Button>

        <div className="flex gap-3">
          <Button variant="outline">Cancel</Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700">Save & Apply</Button>
        </div>
      </div>
    </div>
  );
};

export default CustomViewSheet;
