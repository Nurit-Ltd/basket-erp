"use client";

import CustomizeKpiModal from "@/components/shared/customizeKpiModal";
import ModalBase from "@/components/shared/modalBase";
import { Button } from "@/components/ui/button";
import { salesCreditNotesStates } from "@/data/sales-credit-notes-states-data";
import { MoreVertical } from "lucide-react";
import { useState } from "react";

const CreditNotesStats = () => {
  const [isKpiCustomizerOpen, setIsKpiCustomizerOpen] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-2 lg:grid-cols-4">
        {salesCreditNotesStates.map((item) => (
          <div
            key={item.title}
            className="relative flex flex-col gap-2 rounded-md border border-neutral-200/6 bg-white px-5 py-4.75 duration-300"
          >
            <span className="font-archivo text-xs leading-none font-normal text-neutral-700">
              {item.title}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-neutral-1100 font-archivo text-2xl leading-none font-light">
                {item.number}
              </span>
              <div className="bg-neutral-1100/6 h-6 w-px"></div>
              <span className="text-neutral-1100 font-archivo text-2xl leading-none font-light">
                {item.value}
              </span>
            </div>

            <Button
              onClick={() => setIsKpiCustomizerOpen(true)}
              className="hover:bg-neutral-1100/6 absolute top-1 right-1 h-8 w-8 rounded-sm bg-transparent duration-200 ease-out hover:text-purple-700"
            >
              <MoreVertical />
            </Button>
          </div>
        ))}
      </div>

      <ModalBase
        isModalOpen={isKpiCustomizerOpen}
        setIsModalOpen={setIsKpiCustomizerOpen}
        alignX="right"
        alignY="top"
        from="right"
        maxWidth="max-w-160"
      >
        {({ close }) => <CustomizeKpiModal onClose={close} />}
      </ModalBase>
    </>
  );
};

export default CreditNotesStats;
