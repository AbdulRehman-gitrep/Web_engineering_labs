import React, { useState } from "react";
import Card from "../components/card";
import PageHeader from "../components/PageHeader";
import TabButton from "../components/TabButton";

export default function DashboardTabs() {
  const [tab, setTab] = useState("profile");

  const orders = [
    { id: "o1001", item: "Campus Hoodie", status: "Delivered" },
    { id: "o1002", item: "Notebook Set", status: "Processing" },
    { id: "o1003", item: "Desk Lamp", status: "Shipped" }
  ];

  const [settings, setSettings] = useState({
    emailUpdates: true,
    smsAlerts: false,
    darkFriendlyEmails: true
  });

  return (
    <div className="space-y-6">
      <PageHeader title="10) Dashboard with Tabs" subtitle="Tabs controlled by state." />

      <Card>
        <div className="flex flex-wrap gap-2">
          <TabButton active={tab === "profile"} onClick={() => setTab("profile")}>
            Profile
          </TabButton>
          <TabButton active={tab === "settings"} onClick={() => setTab("settings")}>
            Settings
          </TabButton>
          <TabButton active={tab === "orders"} onClick={() => setTab("orders")}>
            Orders
          </TabButton>
        </div>

        <div className="mt-5">
          {tab === "profile" ? (
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <div>
                <span className="font-semibold">Name:</span> Demo User
              </div>
              <div>
                <span className="font-semibold">Role:</span> Student
              </div>
              <div>
                <span className="font-semibold">Department:</span> Computer Science
              </div>
            </div>
          ) : null}

          {tab === "settings" ? (
            <div className="space-y-3 text-sm">
              {Object.entries(settings).map(([k, v]) => (
                <label key={k} className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{k}</span>
                  <input
                    type="checkbox"
                    checked={v}
                    onChange={() => setSettings((s) => ({ ...s, [k]: !s[k] }))}
                    className="h-4 w-4"
                  />
                </label>
              ))}
            </div>
          ) : null}

          {tab === "orders" ? (
            <ul className="space-y-2">
              {orders.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 text-sm ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
                >
                  <div>
                    <div className="font-semibold">{o.id}</div>
                    <div className="text-slate-600 dark:text-slate-300">{o.item}</div>
                  </div>
                  <span className="rounded-xl bg-white px-3 py-1 text-xs font-medium ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
                    {o.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Card>
    </div>
  );
}