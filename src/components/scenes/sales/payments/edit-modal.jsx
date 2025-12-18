import { useState } from "react";
import { Edit } from "lucide-react"; // pencil icon
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { customerModalData } from "@/data/payment-modal-data";

function EditModal({ label, value, onChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  const handleSave = () => {
    onChange(tempValue);
    setIsEditing(false);
  };

  return (
    <div className="group grid items-start">
      {customerModalData.map((custmer, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className="text-sm">{custmer.mobile}</span>
          {!isEditing && (
            <Edit
              className="h-3.5 w-3.5 cursor-pointer text-neutral-400 opacity-0 group-hover:opacity-100"
              onClick={() => setIsEditing(true)}
            />
          )}
        </div>
      ))}
      <div className="text-neutral-1100 text-sm font-medium">
        {isEditing ? (
          <div className="flex gap-2">
            <Input
              type="text"
              className="rounded border px-1 py-0.5 text-sm"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
            />
            <Button className="text-sm text-blue-600" onClick={handleSave}>
              Save
            </Button>
            <Button
              className="text-sm text-red-500"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
          </div>
        ) : (
          tempValue
        )}
      </div>
    </div>
  );
}
export default EditModal;
