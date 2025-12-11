import { Button } from "@/components/ui/button";
import { Calendar, CreditCard, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function PaymentList({ payments, onReceivePayment }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) => {
    return `$ ${amount}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="space-y-4">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Link
                    href="#"
                    className="text-lg font-medium text-indigo-600 hover:underline"
                  >
                    {payment.payment_id}
                  </Link>
                  <ExternalLink className="h-4 w-4 text-indigo-600" />
                </div>

                <div className="text-gray-600">
                  Reference : {payment.reference}
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>{formatDate(payment.date)}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-gray-400" />
                    <span>{payment.deposit_to}</span>
                  </div>
                </div>
              </div>

              <div className="text-2xl font-semibold text-gray-900">
                {formatAmount(payment.amount)}
              </div>
            </div>
          </div>
        ))}

        <Button
          onClick={onReceivePayment}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border-2 border-indigo-600 bg-white px-6 py-3 font-medium text-indigo-600 transition-colors hover:bg-indigo-50"
        >
          <span className="text-xl">+</span>
          Receive Payment
        </Button>
      </div>
    </div>
  );
}
