import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

const step2Schema = z.object({
  serviceType: z.enum(['HOMECARE', 'NURSING', 'ELDERLY_CARE']),
  startDate: z.string().refine(date => new Date(date) > new Date(), 'Start date must be in the future'),
  endDate: z.string(),
  requiredHoursPerDay: z.number().min(1).max(24),
  schedule: z.enum(['WEEKDAYS', 'WEEKENDS', 'ALL_DAYS']),
});

type Step2Data = z.infer<typeof step2Schema>;

interface Step2FormProps {
  form: UseFormReturn<Step2Data>;
  onSubmit: (data: Step2Data) => void;
  onPrevious: () => void;
}

const Step2Form = ({ form, onSubmit, onPrevious }: Step2FormProps) => {
  const { register, handleSubmit, formState: { errors } } = form;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-bold text-primary mb-6">Care Requirements & Schedule</h2>

      <div>
        <label htmlFor="serviceType" className="block text-sm font-medium">
          Type of Service *
        </label>
        <select
          id="serviceType"
          {...register('serviceType')}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
        >
          <option value="">Select a service type</option>
          <option value="HOMECARE">Homecare Services</option>
          <option value="NURSING">Nursing Care</option>
          <option value="ELDERLY_CARE">Elderly Care</option>
        </select>
        {errors.serviceType && (
          <p className="mt-1 text-sm text-red-600">{errors.serviceType.message}</p>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium">
            Start Date *
          </label>
          <input
            id="startDate"
            type="date"
            {...register('startDate')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          />
          {errors.startDate && (
            <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="endDate" className="block text-sm font-medium">
            End Date *
          </label>
          <input
            id="endDate"
            type="date"
            {...register('endDate')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          />
          {errors.endDate && (
            <p className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="requiredHoursPerDay" className="block text-sm font-medium">
          Required Hours Per Day *
        </label>
        <input
          id="requiredHoursPerDay"
          type="number"
          {...register('requiredHoursPerDay', { valueAsNumber: true })}
          min="1"
          max="24"
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          placeholder="Enter hours (1-24)"
        />
        {errors.requiredHoursPerDay && (
          <p className="mt-1 text-sm text-red-600">{errors.requiredHoursPerDay.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-3">Schedule *</label>
        <div className="space-y-2">
          {['WEEKDAYS', 'WEEKENDS', 'ALL_DAYS'].map((schedule) => (
            <label key={schedule} className="flex items-center">
              <input
                type="radio"
                value={schedule}
                {...register('schedule')}
                className="h-4 w-4 text-primary"
              />
              <span className="ml-2 text-sm capitalize">
                {schedule.replace('_', ' ').toLowerCase()}
              </span>
            </label>
          ))}
        </div>
        {errors.schedule && (
          <p className="mt-1 text-sm text-red-600">{errors.schedule.message}</p>
        )}
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onPrevious}
          className="bg-gray-300 text-gray-700 px-8 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium"
        >
          Previous
        </button>
        <button
          type="submit"
          className="bg-primary text-white px-8 py-2 rounded-lg hover:bg-[#158ace] transition-colors font-medium"
        >
          Next Step
        </button>
      </div>
    </form>
  );
};

export default Step2Form;
