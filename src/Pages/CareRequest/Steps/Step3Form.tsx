import { UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

const step3Schema = z.object({
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'Zip code is required'),
  phoneNumber: z.string().regex(/^\+?[\d\s-()]{10,}$/, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
});

type Step3Data = z.infer<typeof step3Schema>;

interface Step3FormProps {
  form: UseFormReturn<Step3Data>;
  onSubmit: (data: Step3Data) => void;
  onPrevious: () => void;
  isSubmitting: boolean;
}

const Step3Form = ({ form, onSubmit, onPrevious, isSubmitting }: Step3FormProps) => {
  const { register, handleSubmit, formState: { errors } } = form;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-2xl font-bold text-primary mb-6">Location & Contact Information</h2>

      <div>
        <label htmlFor="address" className="block text-sm font-medium">
          Street Address *
        </label>
        <input
          id="address"
          type="text"
          {...register('address')}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
          placeholder="Enter street address"
        />
        {errors.address && (
          <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="city" className="block text-sm font-medium">
            City *
          </label>
          <input
            id="city"
            type="text"
            {...register('city')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="Enter city"
          />
          {errors.city && (
            <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="state" className="block text-sm font-medium">
            State/Province *
          </label>
          <input
            id="state"
            type="text"
            {...register('state')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="Enter state"
          />
          {errors.state && (
            <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="zipCode" className="block text-sm font-medium">
            Zip Code *
          </label>
          <input
            id="zipCode"
            type="text"
            {...register('zipCode')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="Enter zip code"
          />
          {errors.zipCode && (
            <p className="mt-1 text-sm text-red-600">{errors.zipCode.message}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium">
            Phone Number *
          </label>
          <input
            id="phoneNumber"
            type="tel"
            {...register('phoneNumber')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="Enter phone number"
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-sm text-red-600">{errors.phoneNumber.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
            placeholder="Enter email"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isSubmitting}
          className="bg-gray-300 text-gray-700 px-8 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium disabled:opacity-50"
        >
          Previous
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-white px-8 py-2 rounded-lg hover:bg-[#158ace] transition-colors font-medium disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
    </form>
  );
};

export default Step3Form;
