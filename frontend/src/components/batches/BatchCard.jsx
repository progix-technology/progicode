import { Calendar, Clock, Users, MapPin } from 'lucide-react';
import { Button, Badge, Card } from '../common';
import { formatDateShort, getStatusColor, getSeatsPercentage } from '../../utils/helpers';

export default function BatchCard({ batch, onEnquire, onBookDemo }) {
  const seatsPercent = getSeatsPercentage(batch.seatsAvailable, batch.seatsTotal);
  const isFillingFast = seatsPercent < 30;
  const isFull = batch.seatsAvailable === 0;

  return (
    <Card hover className="p-0 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <Badge variant="primary" size="sm" className="mb-2">{batch.courseTitle}</Badge>
            <h3 className="text-card-title font-semibold text-progix-navy">{batch.batchName}</h3>
          </div>
          <Badge className={getStatusColor(batch.status)} size="sm">
            {batch.status}
          </Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4 text-sm">
          <div className="flex items-center gap-2 text-progix-muted">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span>{formatDateShort(batch.startDate)} - {formatDateShort(batch.endDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-progix-muted">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>{batch.timing}</span>
          </div>
          <div className="flex items-center gap-2 text-progix-muted">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">Offline Classroom</span>
          </div>
          <div className="flex items-center gap-2 text-progix-muted">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span>{batch.seatsAvailable}/{batch.seatsTotal} seats left</span>
          </div>
          <div className="flex items-center gap-2 text-progix-muted">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span>{batch.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-progix-muted">
            <Badge variant="outline" size="sm">{batch.trainer}</Badge>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="text-progix-muted">Available Seats</span>
            <span className={`font-medium ${isFull ? 'text-red-600' : isFillingFast ? 'text-orange-600' : 'text-green-600'}`}>
              {isFull ? 'Full' : `${batch.seatsAvailable} of ${batch.seatsTotal} (${seatsPercent}%)`}
            </span>
          </div>
          <div className="h-2 bg-progix-navy/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isFull ? 'bg-red-500' : isFillingFast ? 'bg-orange-500' : 'bg-green-500'
              }`}
              style={{ width: `${seatsPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {batch.isDemoAvailable && (
            <Button variant="secondary" size="sm" onClick={onBookDemo} className="flex-1">
              Book Free Demo
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={onEnquire}
            disabled={isFull}
            className="flex-1"
          >
            {isFull ? 'Batch Full' : 'Enquire Now'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
