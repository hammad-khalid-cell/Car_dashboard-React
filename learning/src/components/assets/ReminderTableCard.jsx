import React from 'react';
import ReminderTableRow from './ReminderTableRow'; // Adjust path as needed

const ReminderTableCard = () => {
  const reminders = [
    {
      id: 1,
      description: "Urgent Safety Recall",
      due: "06/04/2022",
      overdue: "08/04/2022",
      notify: "David Demo",
      status: "Completed",
    },
    {
      id: 2,
      description: "Urgent Safety Recall",
      due: "06/04/2022",
      overdue: "08/04/2022",
      notify: "David Demo",
      status: "Completed",
    },
  ];

  return (
    <div className="col-span-1 md:col-span-2 bg-white rounded-xl p-6 shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Reminder</h2>
        <button className="bg-purple-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-purple-700 transition-colors duration-200 shadow-sm">
          + Add New
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="py-2 px-1">Description</th>
              <th className="py-2 px-1">Due</th>
              <th className="py-2 px-1">Overdue</th>
              <th className="py-2 px-1">Notify</th>
              <th className="py-2 px-1">Status</th>
            </tr>
          </thead>
          <tbody>
            {reminders.map(reminder => (
              <ReminderTableRow
                key={reminder.id}
                description={reminder.description}
                due={reminder.due}
                overdue={reminder.overdue}
                notify={reminder.notify}
                status={reminder.status}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReminderTableCard;
