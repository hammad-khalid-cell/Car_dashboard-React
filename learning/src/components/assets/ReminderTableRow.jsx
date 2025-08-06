import React from 'react';

const ReminderTableRow = ({ description, due, overdue, notify, status }) => {
  return (
    <tr className="border-b border-gray-100">
      <td className="py-3 px-1">{description}</td>
      <td className="py-3 px-1">{due}</td>
      <td className="py-3 px-1">{overdue}</td>
      <td className="py-3 px-1">{notify}</td>
      <td className="py-3 px-1">{status}</td>
    </tr>
  );
};

export default ReminderTableRow;
