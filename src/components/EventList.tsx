import React from "react";
import { CalendarIcon, ClockIcon, AcademicCapIcon, BriefcaseIcon } from "@heroicons/react/24/outline";

interface Event {
  id: string;
  title: string;
  date: string;
  type: "interview" | "followup" | "exam";
  status: string;
  preparationStatus?: string;
}

interface EventListProps {
  events: Event[];
}

export function EventList({ events }: EventListProps) {
  const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const getEventIcon = (type: string) => {
    switch (type) {
      case "interview":
        return BriefcaseIcon;
      case "followup":
        return ClockIcon;
      case "exam":
        return AcademicCapIcon;
      default:
        return CalendarIcon;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case "interview":
        return "text-blue-600 bg-blue-100 dark:text-blue-300 dark:bg-blue-900";
      case "followup":
        return "text-yellow-600 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900";
      case "exam":
        return "text-purple-600 bg-purple-100 dark:text-purple-300 dark:bg-purple-900";
      default:
        return "text-gray-600 bg-gray-100 dark:text-gray-300 dark:bg-gray-700";
    }
  };

  const getStatusColor = (status: string, type: string) => {
    if (type === "exam") {
      switch (status) {
        case "Qualified":
          return "text-green-600 bg-green-100 dark:text-green-300 dark:bg-green-900";
        case "Not Qualified":
          return "text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900";
        case "Pending":
          return "text-yellow-600 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900";
        default:
          return "text-gray-600 bg-gray-100 dark:text-gray-300 dark:bg-gray-700";
      }
    } else {
      switch (status) {
        case "Applied":
          return "text-blue-600 bg-blue-100 dark:text-blue-300 dark:bg-blue-900";
        case "Interview":
          return "text-yellow-600 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900";
        case "Offer":
          return "text-green-600 bg-green-100 dark:text-green-300 dark:bg-green-900";
        case "Rejected":
          return "text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900";
        default:
          return "text-gray-600 bg-gray-100 dark:text-gray-300 dark:bg-gray-700";
      }
    }
  };

  const getDaysUntilEvent = (eventDate: string) => {
    const today = new Date();
    const event = new Date(eventDate);
    const diffTime = event.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatEventType = (type: string) => {
    switch (type) {
      case "interview":
        return "Interview";
      case "followup":
        return "Follow-up";
      case "exam":
        return "Exam";
      default:
        return "Event";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">
        Upcoming Events
      </h3>

      {sortedEvents.length === 0 ? (
        <div className="text-center py-12">
          <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No upcoming events</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Your scheduled interviews and exams will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedEvents.map((event) => {
            const Icon = getEventIcon(event.type);
            const daysUntil = getDaysUntilEvent(event.date);
            
            return (
              <div
                key={event.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${getEventColor(event.type)}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {event.title}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventColor(event.type)}`}>
                        {formatEventType(event.type)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status, event.type)}`}>
                    {event.status}
                  </span>
                  
                  {event.preparationStatus && event.type === "exam" && (
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      event.preparationStatus === "Completed" 
                        ? "text-green-600 bg-green-100 dark:text-green-300 dark:bg-green-900"
                        : event.preparationStatus === "Ongoing"
                        ? "text-yellow-600 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900"
                        : "text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-900"
                    }`}>
                      {event.preparationStatus}
                    </span>
                  )}
                  
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {daysUntil > 0 ? `${daysUntil} days` : daysUntil === 0 ? "Today" : "Past"}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {daysUntil > 0 ? "remaining" : daysUntil === 0 ? "" : "overdue"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
