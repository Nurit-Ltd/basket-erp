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
    initialAvailableColumns
  );
  const [selectedColumns, setSelectedColumns] = useState(
    initialSelectedColumns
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
        col.id === columnId ? { ...col, enabled: !col.enabled } : col
      )
    );
  };

  const removeUser = (userId) => {
    setSelectedUsers(selectedUsers.filter((u) => u.id !== userId));
  };

  const filteredUsers = allUsersList.filter((user) =>
    (user.name + (user.email || "") + (user.phone || ""))
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const filteredAvailableColumns = availableColumns.filter((col) =>
    col.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-auto overflow-auto  font-archivo ">
      <div className="flex items-center px-6 py-4 justify-between  ">
        <h2 className="text-xl font-semibold text-neutral-1100">
          View Customization
        </h2>
      </div>

      <div className=" space-y-6 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="mt-4 px-6 ">
              <h3 className="text-sm font-medium text-neutral-1100 mb-1">
                Table columns preferences
              </h3>
              <p className="text-sm text-neutral-700 mb-4">
                Show only the columns you need. Toggle them on/off and rearrange
                by dragging.
              </p>

              <div className="relative">
                <div className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-neutral-100 flex items-center justify-center pointer-events-none">
                  <SearchIcon className="w-4 h-4 text-neutral-500  cursor-pointer" />
                </div>

                <Input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className=" pl-5 bg-white rounded-t-lg h-8 rounded-b-none border-b-0 focus-visible:ring-0 border-neutral-250 placeholder:font-archivo placeholder:text-neutral-500"
                />
              </div>

              <div className="grid grid-cols-2">
                <div>
                  <div className="border border-neutral-250 border-r-0 rounded-tl-none rounded-bl-lg bg-neutral-50">
                    <h4 className="text-sm font-medium text-neutral-1100 bg-neutral-100 rounded-t-lg  h-8.5 px-6 py-2  border-b border-neutral-250">
                      Available Columns
                    </h4>
                    {filteredAvailableColumns.map((column) => (
                      <div
                        key={column.id}
                        className="flex items-center justify-between h-8.5 px-6 py-2  bg-neutral-150 transition-colors"
                      >
                        <span className="text-sm text-neutral-1100">
                          {column.label}
                        </span>
                        <Switch
                          className="border border-neutral-450 cursor-pointer bg-white "
                          checked={false}
                          onCheckedChange={() => toggleColumn(column.id, true)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="border border-neutral-250 rounded-tr-none rounded-br-lg  bg-neutral-50">
                    <h4 className="text-sm font-medium text-neutral-1100 bg-neutral-100 rounded-t-lg h-8.5 px-6 py-2  border-b border-neutral-250">
                      Selected Columns
                    </h4>
                    {selectedColumns.map((column) => (
                      <div
                        key={column.id}
                        className="flex items-center justify-between  h-8.5 px-6 py-2  bg-neutral-150 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <DottedGridIcon className="h-6 w-8 " />
                          <span className="text-sm text-neutral-1100">
                            {column.label}
                          </span>
                        </div>

                        {column.locked ? (
                          <SideBarLockIcon className="text-neutral-400 w-4 h-4" />
                        ) : (
                          <Switch
                            className="border-neutral-450 bg-white cursor-pointer border"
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

            <div className="w-full h-px ml-6 bg-neutral-250 my-4"></div>

            <div className="px-6">
              <h3 className="text-base font-medium text-neutral-1100 mb-1">
                Define condition
              </h3>

              <p className="text-sm text-neutral-700 mb-4">
                Create your own filter rules for this custom view, or reuse a
                preset.
              </p>

              <div className="border border-neutral-250 rounded-lg rounded-bl-none rounded-br-none border-b-0 px-4 py-4 bg-neutral-100">
                <RadioGroup
                  value={conditionType}
                  onValueChange={setConditionType}
                  className="flex items-center pb-4 gap-4"
                >
                  <div className="bg-neutral-150 flex items-center gap-2 rounded-lg">
                    <div
                      className={`
            flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition
            ${
              conditionType === "custom"
                ? "bg-white shadow-sm"
                : "bg-transparent"
            }
          `}
                      onClick={() => setConditionType("custom")}
                    >
                      <RadioGroupItem
                        value="custom"
                        id="custom"
                        className="data-[state=checked]:border-purple-700 data-[state=unchecked]:border-neutral-450 data-[state=checked]:bg-white w-4 h-4"
                      />
                      <Label
                        htmlFor="custom"
                        className={`
              text-xs font-semibold cursor-pointer
              ${
                conditionType === "custom"
                  ? "text-neutral-1100"
                  : "text-neutral-700"
              }
            `}
                      >
                        Custom Condition
                      </Label>
                    </div>

                    <div
                      className={`
            w-40 flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition
            ${
              conditionType === "preset"
                ? "bg-white shadow-sm"
                : "bg-transparent"
            }
          `}
                      onClick={() => setConditionType("preset")}
                    >
                      <RadioGroupItem
                        value="preset"
                        id="preset"
                        className="data-[state=checked]:border-purple-700 data-[state=unchecked]:border-neutral-450 data-[state=checked]:bg-white w-4 h-4"
                      />
                      <Label
                        htmlFor="preset"
                        className={`
              text-xs font-semibold cursor-pointer
              ${
                conditionType === "preset"
                  ? "text-neutral-1100"
                  : "text-neutral-700"
              }
            `}
                      >
                        Select From Preset
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {conditionType === "preset" && (
                  <div className="flex items-center  h-10 px-2">
                    <Select>
                      <SelectTrigger className="flex-1 bg-white !h-8 rounded-sm max-w-50 border-neutral-450">
                        <SelectValue placeholder="Select a preset" />
                      </SelectTrigger>

                      <SelectContent className="bg-white border-neutral-250">
                        <SelectItem value="preset1">Preset 1</SelectItem>
                        <SelectItem value="preset2">Preset 2</SelectItem>
                        <SelectItem value="preset3">Preset 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {conditionType === "custom" && (
                  <>
                    <div className="flex items-center mb-4 bg-white rounded-lg h-10 px-2">
                      <DottedGridIcon className="h-8 w-6 text-neutral-500" />

                      <div className="flex items-center">
                        <span className="w-12 border border-neutral-150 text-sm text-gray-600 h-8 py-1.5 pl-2 rounded-tl-sm rounded-bl-sm bg-neutral-150">
                          1
                        </span>

                        <Select>
                          <SelectTrigger className="flex-1 bg-white !h-8 rounded-none w-50 border-neutral-450 border-r-0">
                            <SelectValue placeholder="Select Field" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-neutral-250">
                            <SelectItem value="customer">Customer</SelectItem>
                            <SelectItem value="status">Status</SelectItem>
                            <SelectItem value="amount">Amount</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Select>
                        <SelectTrigger className="bg-white border-neutral-450 rounded-none !h-8 w-50 border-r-0">
                          <SelectValue placeholder="Select Comparator" />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-neutral-250">
                          <SelectItem value="equals">Equals</SelectItem>
                          <SelectItem value="contains">Contains</SelectItem>
                          <SelectItem value="greater">Greater than</SelectItem>
                        </SelectContent>
                      </Select>

                      <Input
                        type="text"
                        className="flex-1 bg-white border-neutral-450 w-159 focus-visible:ring-0 h-8 rounded-tr-sm rounded-tl-none rounded-bl-none rounded-br-sm"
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
                        className="text-red-600 hover:text-red-700 cursor-pointer hover:bg-red-50"
                      >
                        <DefineConditionTrashIcon className="h-5 w-5" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      className="text-purple-700 cursor-pointer flex items-center gap-1 p-0 h-auto font-semibold text-sm hover:text-purple-600"
                    >
                      <AddConditionPlusIcon className="w-4 h-4" />
                      <span className="relative">
                        Add Condition
                        <span className="absolute left-0 bottom-0.5 w-3 h-px bg-purple-700"></span>
                      </span>
                    </Button>
                  </>
                )}
              </div>

              <div className="bg-neutral-150 border rounded-bl-lg rounded-br-lg border-neutral-250 px-4 py-1">
                <div className="flex items-center justify-between text-sm text-neutral-350">
                  <span>Condition Pattern</span>
                  <Button variant="ghost" size="sm" className="cursor-pointer">
                    <CoditionalPatternIcon className="h-4 w-4 -mr-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 mt-6">
            <div className="border-l border-neutral-250 h-full  px-5">
              <div className="flex items-start gap-1 mb-4">
                <div className="rounded-full duration-500 ease-in-out w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-purple-100">
                  <Checkbox
                    id="save-preset"
                    checked={saveAsPreset}
                    onCheckedChange={(checked) => setSaveAsPreset(!!checked)}
                    className=" w-4 h-4 "
                  />
                </div>
                <div className="mt-1">
                  <Label
                    htmlFor="save-preset"
                    className="text-sm font-medium text-neutral-1100 cursor-pointer"
                  >
                    Save view as preset
                  </Label>
                  <p className="text-sm text-neutral-700 mt-1">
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
                      className="text-sm font-medium text-neutral-1100 pl-1 flex items-center gap-1"
                    >
                      Preset Name <span className="text-red-500 ">*</span>
                    </Label>
                    <Input
                      id="preset-name"
                      type="text"
                      value={presetName}
                      onChange={(e) => setPresetName(e.target.value)}
                      className="mt-1 bg-white focus-visible:ring-0 border-neutral-450"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-neutral-1100 flex items-center gap-1">
                      Share With <span className="text-red-500">*</span>
                    </Label>

                    <RadioGroup
                      value={shareWith}
                      onValueChange={(value) => setShareWith(value)}
                      className="mt-2 space-y-2 flex items-center"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="me"
                          id="only-me"
                          className="data-[state=checked]:border-purple-700 data-[state=unchecked]:border-neutral-450  data-[state=checked]:bg-white w-4 h-4"
                        />
                        <Label
                          htmlFor="only-me"
                          className="text-sm text-neutral-700 font-medium  cursor-pointer"
                        >
                          Only Me
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2 mb-1.5">
                        <RadioGroupItem
                          value="everyone"
                          id="everyone"
                          className="data-[state=checked]:border-purple-700 data-[state=unchecked]:border-neutral-450  data-[state=checked]:bg-white w-4 h-4"
                        />
                        <Label
                          htmlFor="everyone"
                          className="text-sm text-neutral-700 font-medium cursor-pointer"
                        >
                          Everyone
                        </Label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="selected"
                          id="selected-users"
                          className="data-[state=checked]:border-purple-700 data-[state=unchecked]:border-neutral-450  data-[state=checked]:bg-white w-4 h-4"
                        />
                        <Label
                          htmlFor="selected-users"
                          className="text-sm text-neutral-700 font-medium cursor-pointer"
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
                            className=" w-full pl-3 pr-12 h-8 border focus-visible:ring-0 border-neutral-450 rounded-lg rounded-bl-none rounded-br-none placeholder:text-neutral-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-purple-600 transition "
                          />

                          <div className="absolute right-1 top-1/2 -translate-y-1/2 h-6.5 w-6.5 rounded-xs bg-neutral-100 flex items-center justify-center">
                            <ShareWithUserIcon className="h-4 w-4 text-gray-400" />
                          </div>
                        </div>

                        {searchText.length > 0 && filteredUsers.length > 0 && (
                          <div className="bg-neutral-100 border border-neutral-450 rounded-lg  shadow-md p-2 space-y-1">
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
                                className="flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-100"
                              >
                                <span className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-xs">
                                  {user.avatar}
                                </span>

                                <span className="text-sm text-neutral-1100 font-medium">
                                  {user.name}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 border border-neutral-450 h-auto py-2 rounded-lg px-2 -mt-2 border-t-0 rounded-tl-none rounded-tr-none">
                          {selectedUsers.map((user, index) => (
                            <div
                              key={`${user.id}-${index}`}
                              className="flex items-center gap-2 bg-neutral-250 h-6 rounded-full pl-1 pr-1 py-1"
                            >
                              <span className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-xs">
                                {user.avatar}
                              </span>

                              <span className="text-sm text-neutral-1100 font-medium">
                                {user.name}
                              </span>

                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5 rounded-full text-red-500 hover:text-red-700 bg-red-100 hover:bg-red-200 cursor-pointer"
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

      <div className="flex mt-5 items-center px-4 h-20  justify-between py-4 mb-0 border border-neutral-250 bg-neutral-100">
        <Button
          variant="text"
          className="text-red-600 p-0 cursor-pointer  h-auto font-semibold text-sm hover:text-red-700"
        >
          <X className="h-4 w-4" />
          <span className="relative flex items-center gap-1">
            Clear Changes
            <span className="absolute left-0 bottom-0.5 w-3 h-px bg-red-600"></span>
          </span>
        </Button>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="border-none cursor-pointer font-semibold bg-neutral-150"
          >
            <span className="relative">
              Cancel
              <span className="absolute left-0 bottom-0.5 w-3 h-px bg-neutral-1100"></span>
            </span>
          </Button>
          <Button className="bg-purple-800 text-white cursor-pointer font-semibold  hover:bg-purple-600">
            <SaveCheckIcon className="w-4 h-4" />
            <span className="relative flex ">
              Save & Apply
              <span className="absolute left-0 bottom-0.5 w-3 h-px bg-white"></span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CustomViewSheet;
