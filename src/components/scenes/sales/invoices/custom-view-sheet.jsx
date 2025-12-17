"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AddConditionPlusIcon,
  CoditionalPatternIcon,
  CrossIcon,
  DefineConditionPlusIcon,
  DefineConditionTrashIcon,
  DottedGridIcon,
  SaveCheckIcon,
  SearchIcon,
  ShareWithUserIcon,
  SideBarLockIcon,
} from "@/components/shared/svg";

import {
  initialAvailableColumns,
  initialSelectedColumns,
  initialSelectedUsers,
  allUsersList,
} from "@/data/custom-view-sheet-data";

const CustomViewSheet = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [saveAsPreset, setSaveAsPreset] = useState(true);
  const [presetName, setPresetName] = useState("");
  const [shareWith, setShareWith] = useState("selected");
  const [conditionType, setConditionType] = useState("custom");
  const [searchText, setSearchText] = useState("");

  const [availableColumns, setAvailableColumns] = useState(
    initialAvailableColumns,
  );
  const [selectedColumns, setSelectedColumns] = useState(
    initialSelectedColumns,
  );
  const [selectedUsers, setSelectedUsers] = useState(initialSelectedUsers);

  const toggleColumn = (columnId, isAvailable) => {
    if (isAvailable) {
      const column = availableColumns.find((c) => c.id === columnId);
      if (column) {
        setAvailableColumns(availableColumns.filter((c) => c.id !== columnId));
        setSelectedColumns([...selectedColumns, { ...column, enabled: false }]);
      }
    } else {
      const column = selectedColumns.find((c) => c.id === columnId);
      if (column && !column.locked) {
        setSelectedColumns(selectedColumns.filter((c) => c.id !== columnId));
        setAvailableColumns([
          ...availableColumns,
          { ...column, enabled: false },
        ]);
      }
    }
  };

  const toggleColumnEnabled = (columnId) => {
    setSelectedColumns(
      selectedColumns.map((col) =>
        col.id === columnId ? { ...col, enabled: !col.enabled } : col,
      ),
    );
  };

  const removeUser = (userId) => {
    setSelectedUsers(selectedUsers.filter((u) => u.id !== userId));
  };

  const filteredUsers = allUsersList.filter((user) =>
    (user.name + (user.email || "") + (user.phone || ""))
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );

  const filteredAvailableColumns = availableColumns.filter((col) =>
    col.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="font-archivo h-auto w-full overflow-auto">
      <div className="flex items-center justify-between px-6 py-4">
        <h2 className="text-neutral-1100 text-xl font-semibold">
          View Customization
        </h2>
      </div>

      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="mt-4 px-6">
              <h3 className="text-neutral-1100 mb-1 text-sm font-medium">
                Table columns preferences
              </h3>
              <p className="mb-4 text-sm text-neutral-700">
                Show only the columns you need. Toggle them on/off and rearrange
                by dragging.
              </p>

              <div className="relative">
                <div className="pointer-events-none absolute top-1/2 right-2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md bg-neutral-100">
                  <SearchIcon className="h-4 w-4 cursor-pointer text-neutral-500" />
                </div>

                <Input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-neutral-1100/6 placeholder:font-archivo h-8 rounded-t-lg rounded-b-none border-b-0 bg-white pl-5 placeholder:text-neutral-500 focus-visible:ring-0"
                />
              </div>

              <div className="grid grid-cols-2">
                <div>
                  <div className="border-neutral-1100/6 rounded-tl-none rounded-bl-lg border border-r-0 bg-neutral-50">
                    <h4 className="text-neutral-1100 border-neutral-1100/6 h-8.5 rounded-t-lg border-b bg-neutral-100 px-6 py-2 text-sm font-medium">
                      Available Columns
                    </h4>
                    {filteredAvailableColumns.map((column) => (
                      <div
                        key={column.id}
                        className="bg-neutral-1100/3 flex h-8.5 items-center justify-between px-6 py-2 transition-colors"
                      >
                        <span className="text-neutral-1100 text-sm">
                          {column.label}
                        </span>
                        <Switch
                          className="border-neutral-1100/31 cursor-pointer border bg-white"
                          checked={false}
                          onCheckedChange={() => toggleColumn(column.id, true)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="border-neutral-1100/6 rounded-tr-none rounded-br-lg border bg-neutral-50">
                    <h4 className="text-neutral-1100 border-neutral-1100/6 h-8.5 rounded-t-lg border-b bg-neutral-100 px-6 py-2 text-sm font-medium">
                      Selected Columns
                    </h4>
                    {selectedColumns.map((column) => (
                      <div
                        key={column.id}
                        className="bg-neutral-1100/3 flex h-8.5 items-center justify-between px-6 py-2 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <DottedGridIcon className="h-6 w-8" />
                          <span className="text-neutral-1100 text-sm">
                            {column.label}
                          </span>
                        </div>

                        {column.locked ? (
                          <SideBarLockIcon className="h-4 w-4 text-neutral-400" />
                        ) : (
                          <Switch
                            className="border-neutral-1100/31 cursor-pointer border bg-white"
                            checked={column.enabled}
                            onCheckedChange={() =>
                              toggleColumnEnabled(column.id)
                            }
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-1100/6 my-4 ml-6 h-px w-full"></div>

            <div className="px-6">
              <h3 className="text-neutral-1100 mb-1 text-base font-medium">
                Define condition
              </h3>

              <p className="mb-4 text-sm text-neutral-700">
                Create your own filter rules for this custom view, or reuse a
                preset.
              </p>

              <div className="border-neutral-1100/6 rounded-lg rounded-br-none rounded-bl-none border border-b-0 bg-neutral-100 px-4 py-4">
                <RadioGroup
                  value={conditionType}
                  onValueChange={setConditionType}
                  className="flex items-center gap-4 pb-4"
                >
                  <div className="bg-neutral-1100/3 flex items-center gap-2 rounded-lg">
                    <div
                      className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 transition ${
                        conditionType === "custom"
                          ? "bg-white shadow-sm"
                          : "bg-transparent"
                      } `}
                      onClick={() => setConditionType("custom")}
                    >
                      <RadioGroupItem
                        value="custom"
                        id="custom"
                        className="data-[state=unchecked]:border-neutral-1100/31 h-4 w-4 data-[state=checked]:border-purple-700 data-[state=checked]:bg-white"
                      />
                      <Label
                        htmlFor="custom"
                        className={`cursor-pointer text-xs font-semibold ${
                          conditionType === "custom"
                            ? "text-neutral-1100"
                            : "text-neutral-700"
                        } `}
                      >
                        Custom Condition
                      </Label>
                    </div>

                    <div
                      className={`flex w-40 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 transition ${
                        conditionType === "preset"
                          ? "bg-white shadow-sm"
                          : "bg-transparent"
                      } `}
                      onClick={() => setConditionType("preset")}
                    >
                      <RadioGroupItem
                        value="preset"
                        id="preset"
                        className="data-[state=unchecked]:border-neutral-1100/31 h-4 w-4 data-[state=checked]:border-purple-700 data-[state=checked]:bg-white"
                      />
                      <Label
                        htmlFor="preset"
                        className={`cursor-pointer text-xs font-semibold ${
                          conditionType === "preset"
                            ? "text-neutral-1100"
                            : "text-neutral-700"
                        } `}
                      >
                        Select From Preset
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {conditionType === "preset" && (
                  <div className="flex h-10 items-center px-2">
                    <Select>
                      <SelectTrigger className="border-neutral-1100/31 h-8! max-w-50 flex-1 rounded-sm bg-white">
                        <SelectValue placeholder="Select a preset" />
                      </SelectTrigger>

                      <SelectContent className="border-neutral-1100/6 bg-white">
                        <SelectItem value="preset1">Preset 1</SelectItem>
                        <SelectItem value="preset2">Preset 2</SelectItem>
                        <SelectItem value="preset3">Preset 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {conditionType === "custom" && (
                  <>
                    <div className="mb-4 flex h-10 items-center rounded-lg bg-white px-2">
                      <DottedGridIcon className="h-8 w-6 text-neutral-500" />

                      <div className="flex items-center">
                        <span className="border-neutral-1100/3 bg-neutral-1100/3 h-8 w-12 rounded-tl-sm rounded-bl-sm border py-1.5 pl-2 text-sm text-gray-600">
                          1
                        </span>

                        <Select>
                          <SelectTrigger className="border-neutral-1100/31 h-8! w-50 flex-1 rounded-none border-r-0 bg-white">
                            <SelectValue placeholder="Select Field" />
                          </SelectTrigger>
                          <SelectContent className="border-neutral-1100/6 bg-white">
                            <SelectItem value="customer">Customer</SelectItem>
                            <SelectItem value="status">Status</SelectItem>
                            <SelectItem value="amount">Amount</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Select>
                        <SelectTrigger className="border-neutral-1100/31 h-8! w-50 rounded-none border-r-0 bg-white">
                          <SelectValue placeholder="Select Comparator" />
                        </SelectTrigger>
                        <SelectContent className="border-neutral-1100/6 bg-white">
                          <SelectItem value="equals">Equals</SelectItem>
                          <SelectItem value="contains">Contains</SelectItem>
                          <SelectItem value="greater">Greater than</SelectItem>
                        </SelectContent>
                      </Select>

                      <Input
                        type="text"
                        className="border-neutral-1100/31 h-8 w-159 flex-1 rounded-tl-none rounded-tr-sm rounded-br-sm rounded-bl-none bg-white focus-visible:ring-0"
                      />

                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-neutral-1100 ml-2 cursor-pointer hover:bg-green-50"
                      >
                        <DefineConditionPlusIcon className="h-5 w-5" />
                      </Button>

                      <Button
                        size="icon"
                        variant="ghost"
                        className="cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <DefineConditionTrashIcon className="h-5 w-5" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      className="flex h-auto cursor-pointer items-center gap-1 p-0 text-sm font-semibold text-purple-700 hover:text-purple-600"
                    >
                      <AddConditionPlusIcon className="h-4 w-4" />
                      <span className="relative">
                        Add Condition
                        <span className="absolute bottom-0.5 left-0 h-px w-3 bg-purple-700"></span>
                      </span>
                    </Button>
                  </>
                )}
              </div>

              <div className="bg-neutral-1100/3 border-neutral-1100/6 rounded-br-lg rounded-bl-lg border px-4 py-1">
                <div className="text-neutral-1100/14 flex items-center justify-between text-sm">
                  <span>Condition Pattern</span>
                  <Button variant="ghost" size="sm" className="cursor-pointer">
                    <CoditionalPatternIcon className="-mr-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            <div className="border-neutral-1100/6 h-full border-l px-5">
              <div className="mb-4 flex items-start gap-1">
                <div className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full duration-500 ease-in-out hover:bg-purple-100">
                  <Checkbox
                    id="save-preset"
                    checked={saveAsPreset}
                    onCheckedChange={(checked) => setSaveAsPreset(!!checked)}
                    className="h-4 w-4"
                  />
                </div>
                <div className="mt-1">
                  <Label
                    htmlFor="save-preset"
                    className="text-neutral-1100 cursor-pointer text-sm font-medium"
                  >
                    Save view as preset
                  </Label>
                  <p className="mt-1 text-sm text-neutral-700">
                    Give your custom view a name to save it. Saved views will
                    appear in the tabs above the list table.
                  </p>
                </div>
              </div>

              {saveAsPreset && (
                <div className="space-y-4 px-7">
                  <div>
                    <Label
                      htmlFor="preset-name"
                      className="text-neutral-1100 flex items-center gap-1 pl-1 text-sm font-medium"
                    >
                      Preset Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="preset-name"
                      type="text"
                      value={presetName}
                      onChange={(e) => setPresetName(e.target.value)}
                      className="border-neutral-1100/31 mt-1 bg-white focus-visible:ring-0"
                    />
                  </div>

                  <div>
                    <Label className="text-neutral-1100 flex items-center gap-1 text-sm font-medium">
                      Share With <span className="text-red-500">*</span>
                    </Label>

                    <RadioGroup
                      value={shareWith}
                      onValueChange={(value) => setShareWith(value)}
                      className="mt-2 flex items-center space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="me"
                          id="only-me"
                          className="data-[state=unchecked]:border-neutral-1100/31 h-4 w-4 data-[state=checked]:border-purple-700 data-[state=checked]:bg-white"
                        />
                        <Label
                          htmlFor="only-me"
                          className="cursor-pointer text-sm font-medium text-neutral-700"
                        >
                          Only Me
                        </Label>
                      </div>

                      <div className="mb-1.5 flex items-center space-x-2">
                        <RadioGroupItem
                          value="everyone"
                          id="everyone"
                          className="data-[state=unchecked]:border-neutral-1100/31 h-4 w-4 data-[state=checked]:border-purple-700 data-[state=checked]:bg-white"
                        />
                        <Label
                          htmlFor="everyone"
                          className="cursor-pointer text-sm font-medium text-neutral-700"
                        >
                          Everyone
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="selected"
                          id="selected-users"
                          className="data-[state=unchecked]:border-neutral-1100/31 h-4 w-4 data-[state=checked]:border-purple-700 data-[state=checked]:bg-white"
                        />
                        <Label
                          htmlFor="selected-users"
                          className="cursor-pointer text-sm font-medium text-neutral-700"
                        >
                          Selected Users
                        </Label>
                      </div>
                    </RadioGroup>

                    {shareWith === "selected" && (
                      <div className="mt-3 space-y-2">
                        <div className="relative w-full">
                          <Input
                            type="text"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            placeholder="Search user by name, email or phone number"
                            className="border-neutral-1100/31 h-8 w-full rounded-lg rounded-br-none rounded-bl-none border bg-white pr-12 pl-3 transition placeholder:text-neutral-500 focus:border-purple-600 focus:ring-2 focus:ring-purple-600 focus:outline-none focus-visible:ring-0"
                          />

                          <div className="absolute top-1/2 right-1 flex h-6.5 w-6.5 -translate-y-1/2 items-center justify-center rounded-xs bg-neutral-100">
                            <ShareWithUserIcon className="h-4 w-4 text-gray-400" />
                          </div>
                        </div>

                        {searchText.length > 0 && filteredUsers.length > 0 && (
                          <div className="border-neutral-1100/31 space-y-1 rounded-lg border bg-neutral-100 p-2 shadow-md">
                            {filteredUsers.map((user) => (
                              <div
                                key={user.id}
                                onClick={() => {
                                  if (
                                    !selectedUsers.some((u) => u.id === user.id)
                                  ) {
                                    setSelectedUsers([...selectedUsers, user]);
                                  }
                                  setSearchText("");
                                }}
                                className="flex cursor-pointer items-center gap-2 rounded p-2 hover:bg-gray-100"
                              >
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-xs">
                                  {user.avatar}
                                </span>

                                <span className="text-neutral-1100 text-sm font-medium">
                                  {user.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="border-neutral-1100/31 -mt-2 flex h-auto flex-wrap gap-2 rounded-lg rounded-tl-none rounded-tr-none border border-t-0 px-2 py-2">
                          {selectedUsers.map((user, index) => (
                            <div
                              key={`${user.id}-${index}`}
                              className="bg-neutral-1100/6 flex h-6 items-center gap-2 rounded-full py-1 pr-1 pl-1"
                            >
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-xs">
                                {user.avatar}
                              </span>

                              <span className="text-neutral-1100 text-sm font-medium">
                                {user.name}
                              </span>

                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 cursor-pointer rounded-full bg-red-100 text-red-500 hover:bg-red-200 hover:text-red-700"
                                onClick={() => removeUser(user.id)}
                              >
                                <CrossIcon className="h-3 w-3" />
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

      <div className="border-neutral-1100/6 mt-5 mb-0 flex h-20 items-center justify-between border bg-neutral-100 px-4 py-4">
        <Button
          variant="text"
          className="h-auto cursor-pointer p-0 text-sm font-semibold text-red-600 hover:text-red-700"
        >
          <X className="h-4 w-4" />
          <span className="relative flex items-center gap-1">
            Clear Changes
            <span className="absolute bottom-0.5 left-0 h-px w-3 bg-red-600"></span>
          </span>
        </Button>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="bg-neutral-1100/3 cursor-pointer border-none font-semibold"
          >
            <span className="relative">
              Cancel
              <span className="bg-neutral-1100 absolute bottom-0.5 left-0 h-px w-3"></span>
            </span>
          </Button>
          <Button className="cursor-pointer bg-purple-800 font-semibold text-white hover:bg-purple-600">
            <SaveCheckIcon className="h-4 w-4" />
            <span className="relative flex">
              Save & Apply
              <span className="absolute bottom-0.5 left-0 h-px w-3 bg-white"></span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomViewSheet;
