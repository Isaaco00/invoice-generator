"use client";

import { useMemo, useState } from "react";

type Item = {
  id: number;
  description: string;
  quantity: number;
  price: number;
};

export default function Home() {
  const [businessName, setBusinessName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [invoiceDate, setInvoiceDate] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [tax, setTax] = useState(0);
  const [discount, setDiscount] = useState(0);

  const [items, setItems] = useState<Item[]>([
    {
      id: Date.now(),
      description: "",
      quantity: 1,
      price: 0,
    },
  ]);

  const subtotal = useMemo(() => {
    return items.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );
  }, [items]);

  const taxAmount = subtotal * (tax / 100);
  const discountAmount = subtotal * (discount / 100);
  const total = subtotal + taxAmount - discountAmount;

  function updateItem(
    id: number,
    field: keyof Item,
    value: string | number
  ) {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]:
                field === "quantity" || field === "price"
                  ? Number(value)
                  : value,
            }
          : item
      )
    );
  }

  function addItem() {
    setItems((current) => [
      ...current,
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        price: 0,
      },
    ]);
  }

  function removeItem(id: number) {
    if (items.length === 1) return;

    setItems((current) => current.filter((item) => item.id !== id));
  }

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(value);
  }

  function handlePrint() {
    window.print();
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 text-gray-900">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Invoice Generator</h1>
            <p className="mt-1 text-gray-500">
              Create professional invoices quickly and easily.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="rounded-lg bg-gray-900 px-5 py-3 font-medium text-white hover:bg-gray-700"
          >
            Print / Save PDF
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* FORM */}
          <section className="invoice-form rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold">Invoice Details</h2>

            {/* Business */}
            <div className="mb-8">
              <h3 className="mb-4 font-semibold">Business Information</h3>

              <div className="space-y-3">
                <input
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Business name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />

                <input
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  placeholder="Business email"
                  type="email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />

                <input
                  value={businessPhone}
                  onChange={(e) => setBusinessPhone(e.target.value)}
                  placeholder="Business phone"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />

                <textarea
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Business address"
                  rows={2}
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />
              </div>
            </div>

            {/* Customer */}
            <div className="mb-8">
              <h3 className="mb-4 font-semibold">Customer Information</h3>

              <div className="space-y-3">
                <input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Customer name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />

                <input
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Customer email"
                  type="email"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />

                <textarea
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Customer address"
                  rows={2}
                  className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />
              </div>
            </div>

            {/* Invoice */}
            <div className="mb-8">
              <h3 className="mb-4 font-semibold">Invoice Information</h3>

              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  placeholder="Invoice number"
                  className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                />

                <div className="relative">
                  <input
                    type="text"
                    value={
                      invoiceDate
                        ? new Date(invoiceDate + "T00:00:00").toLocaleDateString("en-US")
                        : ""
                    }
                    onChange={(e) => {
                      const value = e.target.value;

                      if (value.length === 10) {
                        const [month, day, year] = value.split("/");

                        if (month && day && year) {
                          setInvoiceDate(`${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`);
                        }
                      }
                    }}
                    placeholder="mm/dd/yyyy"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-gray-900"
                  />

                  <input
                    type="date"
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="absolute right-3 top-1/2 h-6 w-6 -translate-y-1/2 cursor-pointer opacity-0"
                  />

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                    📅
                  </span>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={
                      dueDate
                        ? new Date(dueDate + "T00:00:00").toLocaleDateString("en-US")
                        : ""
                    }
                    onChange={(e) => {
                      const value = e.target.value;

                      if (value.length === 10) {
                        const [month, day, year] = value.split("/");

                        if (month && day && year) {
                          setDueDate(`${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`);
                        }
                      }
                    }}
                    placeholder="mm/dd/yyyy"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-gray-900"
                  />

                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="absolute right-3 top-1/2 h-6 w-6 -translate-y-1/2 cursor-pointer opacity-0"
                  />

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                    📅
                  </span>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold">Items</h3>

                <button
                  onClick={addItem}
                  className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                >
                  + Add Item
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="grid gap-2 rounded-lg border border-gray-200 p-3 sm:grid-cols-[1fr_80px_110px_40px]"
                  >
                    <input
                      value={item.description}
                      onChange={(e) =>
                        updateItem(
                          item.id,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="Item / service"
                      className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
                    />

                    <input
                      type="number"
                      min="1"
                      value={item.quantity === 1 ? "" : item.quantity}
                      placeholder="Qty"
                      onChange={(e) =>
                        updateItem(item.id, "quantity", e.target.value)
                      }
                      className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
                    />

                    <input
                      type="number"
                      min="0"
                      value={item.price === 0 ? "" : item.price}
                      placeholder="Price"
                      onChange={(e) =>
                        updateItem(item.id, "price", e.target.value)
                      }
                      className="rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
                    />

                    <button
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tax & Discount */}
            <div>
              <h3 className="mb-4 font-semibold">Adjustments</h3>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm text-gray-500">
                    Tax (%)
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={tax === 0 ? "" : tax}
                    placeholder="0"
                    onChange={(e) => setTax(Number(e.target.value))}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm text-gray-500">
                    Discount (%)
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={discount === 0 ? "" : discount}
                    placeholder="0"
                    onChange={(e) =>
                      setDiscount(Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* PREVIEW */}
          <section className="invoice-preview rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print:shadow-none">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold">
                  {businessName || "Your Business"}
                </h2>

                <div className="mt-2 text-sm text-gray-500">
                  <p>{businessEmail || "business@email.com"}</p>
                  <p>{businessPhone || "Phone number"}</p>
                  <p className="whitespace-pre-wrap">
                    {businessAddress || "Business address"}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <h3 className="text-2xl font-bold">INVOICE</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {invoiceNumber}
                </p>
              </div>
            </div>

            <div className="mb-8 grid gap-6 border-y border-gray-200 py-5 sm:grid-cols-2">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase text-gray-400">
                  Bill To
                </p>

                <p className="font-semibold">
                  {customerName || "Customer Name"}
                </p>

                <p className="text-sm text-gray-500">
                  {customerEmail || "customer@email.com"}
                </p>

                <p className="whitespace-pre-wrap text-sm text-gray-500">
                  {customerAddress || "Customer address"}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-sm text-gray-500">
                  Invoice Date:{" "}
                  <span className="font-medium text-gray-900">
                    {invoiceDate || "—"}
                  </span>
                </p>

                <p className="text-sm text-gray-500">
                  Due Date:{" "}
                  <span className="font-medium text-gray-900">
                    {dueDate || "—"}
                  </span>
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr className="text-left text-sm">
                    <th className="px-4 py-3">Item</th>
                    <th className="px-4 py-3 text-center">Qty</th>
                    <th className="px-4 py-3 text-right">Price</th>
                    <th className="px-4 py-3 text-right">Total</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">
                  {items.map((item) => (
                    <tr key={item.id} className="text-sm">
                      <td className="px-4 py-3">
                        {item.description || "Item / Service"}
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.quantity}
                      </td>

                      <td className="px-4 py-3 text-right">
                        {formatCurrency(item.price)}
                      </td>

                      <td className="px-4 py-3 text-right font-medium">
                        {formatCurrency(item.quantity * item.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 ml-auto max-w-sm space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Tax ({tax}%)
                </span>
                <span>{formatCurrency(taxAmount)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Discount ({discount}%)
                </span>
                <span>-{formatCurrency(discountAmount)}</span>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-3 text-lg font-bold">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="mt-10 border-t border-gray-200 pt-5 text-center text-sm text-gray-400">
              Thank you for your business.
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}