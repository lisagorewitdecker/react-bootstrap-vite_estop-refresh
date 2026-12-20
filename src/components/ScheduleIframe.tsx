import React from 'react';
import './ScheduleIframe.css';

export const ScheduleIframe: React.FC = () => {
    return (
        <iframe
            className="schedule-iframe"
            src="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2ZCzKMpxsDgy3QIYZTfsvvJUdvRk-jvBV0w8lJruHsQC7XKkoXjSkAI2Tti5absT-wnaXc05Zy"
            title="Book an eStop driving lesson with Google Calendar"

        />
    );
};
