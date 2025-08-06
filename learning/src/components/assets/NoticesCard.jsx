import React from 'react';
import NoticeItem from './NoticeItem';
import message from "../../assets/assets/message.png";
import exclamation from "../../assets/assets/exclamation.png";
import driver from "../../assets/assets/driver.png";

const NoticesCard = () => {
  const notices = [
    {
      id: 1,
      iconSrc: message,
      date: "Monday, 6th April 2020",
      description: "Book for General Service",
      statusText: "COMPLETED",
      statusBgColor: "bg-green-400",
    },
    {
      id: 2,
      iconSrc:exclamation,
      date: "Thursday, 24th October 2021",
      description: "Vehicle LV 001 has been marked for recall.",
      timestamp: "14:07 - 21/11/2021",
    },
    {
      id: 3,
      iconSrc: driver,
      date: "Monday, 13th August 2018",
      description: "Maintenance Completed, Collect",
      timestamp: "14:07 - 21/11/2021",
    },
  ];

  return (
    <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg">
      <p className="font-bold text-xl text-gray-800 mb-6">Notices</p>
      <div className="space-y-4">
        {notices.map(notice => (
          <NoticeItem
            key={notice.id}
            iconSrc={notice.iconSrc}
            date={notice.date}
            description={notice.description}
            statusText={notice.statusText}
            statusBgColor={notice.statusBgColor}
            timestamp={notice.timestamp}
          />
        ))}
      </div>
    </div>
  );
};

export default NoticesCard;
