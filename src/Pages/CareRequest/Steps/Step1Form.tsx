import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

const step1Schema = z.object({
  patientName: z.string().min(2, 'Patient name is required'),
  patientAge: z.number().min(1).max(150, 'Please enter a valid age'),
  medicalCondition: z.string().min(5, 'Please describe the medical condition'),
  mobilityLevel: z.enum(['FULLY_MOBILE', 'PARTIALLY_MOBILE', 'IMMOBILE']),
});

type Step1Data = z.infer<typeof step1Schema>;

interface Step1FormProps {
  form: UseFormReturn<Step1Data>;
  onSubmit: (data: Step1Data) => void;
}

const Step1Form = ({ form, onSubmit }: Step1FormProps) => {
  const { register, handleSubmit, formState: { errors } } = form;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-bold text-primary mb-6">Patient Details</h2>

      <div>
        <label htmlFor="patientName" className="block text-sm font-medium">
          Patient Name *
        </label>
        <input
          id="patientName"
          type="text"
          {...register('patientName')}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          placeholder="Enter patient's full name"
        />
        {errors.patientName && (
          <p className="mt-1 text-sm text-red-600">{errors.patientName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="patientAge" className="block text-sm font-medium">
          Patient Age *
        </label>
        <input
          id="patientAge"
          type="number"
          {...register('patientAge', { valueAsNumber: true })}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          placeholder="Enter patient's age"
        />
        {errors.patientAge && (
          <p className="mt-1 text-sm text-red-600">{errors.patientAge.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="medicalCondition" className="block text-sm font-medium">
          Medical Condition *
        </label>
        <textarea
          id="medicalCondition"
          {...register('medicalCondition')}
          rows={4}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          placeholder="Describe the patient's medical condition and any special needs"
        />
        {errors.medicalCondition && (
          <p className="mt-1 text-sm text-red-600">{errors.medicalCondition.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-3">Mobility Level *</label>
        <div className="space-y-2">
          {['FULLY_MOBILE', 'PARTIALLY_MOBILE', 'IMMOBILE'].map((level) => (
            <label key={level} className="flex items-center">
              <input
                type="radio"
                value={level}
                {...register('mobilityLevel')}
                className="h-4 w-4 text-primary"
              />
              <span className="ml-2 text-sm capitalize">
                {level.replace('_', ' ').toLowerCase()}
              </span>
            </label>
          ))}
        </div>
        {errors.mobilityLevel && (
          <p className="mt-1 text-sm text-red-600">{errors.mobilityLevel.message}</p>
        )}
      </div>

      <div className="flex justify-end">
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

export default Step1Form;
