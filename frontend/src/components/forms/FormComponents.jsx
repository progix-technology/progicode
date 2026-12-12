import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Textarea, Select, Card } from '../common';
import { useToast } from '../../hooks/useToast';
import { apiService } from '../../utils/api';
import {
  enquirySchema,
  demoBookingSchema,
  internshipApplicationSchema,
  contactFormSchema,
  courseEnquirySchema,
} from '../../utils/validation';
import {
  COURSE_OPTIONS,
  QUALIFICATIONS,
  BATCH_TIMINGS,
  APPRENTICESHIP_DURATIONS,
  CONTACT_SUBJECTS,
  DEMO_TIME_SLOTS,
} from '../../utils/helpers';

const formConfigs = {
  enquiry: {
    schema: enquirySchema,
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      course: '',
      preferredBatch: '',
      message: '',
    },
    submitFn: apiService.submitEnquiry,
    successMessage: 'Enquiry submitted successfully! Our team will contact you soon.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: 'Enter 10-digit mobile number', required: true },
      { name: 'course', label: 'Interested Course', type: 'select', options: COURSE_OPTIONS, required: true },
      { name: 'preferredBatch', label: 'Preferred Batch', type: 'select', options: BATCH_TIMINGS, required: false },
      { name: 'message', label: 'Message (Optional)', type: 'textarea', placeholder: 'Any specific queries...', required: false },
    ],
  },
  demoBooking: {
    schema: demoBookingSchema,
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      interestedCourse: '',
      qualification: '',
      preferredDate: '',
      preferredTime: '',
      message: '',
    },
    submitFn: apiService.bookDemo,
    successMessage: 'Demo booked successfully! You will receive a confirmation call shortly.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: 'Enter 10-digit mobile number', required: true },
      { name: 'interestedCourse', label: 'Interested Course', type: 'select', options: COURSE_OPTIONS, required: true },
      { name: 'qualification', label: 'Current Qualification', type: 'select', options: QUALIFICATIONS, required: true },
      { name: 'preferredDate', label: 'Preferred Date', type: 'date', required: true },
      { name: 'preferredTime', label: 'Preferred Time Slot', type: 'select', options: DEMO_TIME_SLOTS, required: true },
      { name: 'message', label: 'Message (Optional)', type: 'textarea', placeholder: 'Any specific requirements...', required: false },
    ],
  },
  internship: {
    schema: internshipApplicationSchema,
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      college: '',
      qualification: '',
      technology: '',
      duration: '',
      resume: null,
      message: '',
    },
    submitFn: apiService.applyInternship,
    successMessage: 'Application submitted successfully! One of our executives will call or message you shortly.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: 'Enter 10-digit mobile number', required: true },
      { name: 'college', label: 'College/University', type: 'text', placeholder: 'Enter college name', required: true },
      { name: 'qualification', label: 'Current Qualification', type: 'select', options: QUALIFICATIONS, required: true },
      { name: 'technology', label: 'Preferred Technology', type: 'select', options: COURSE_OPTIONS, required: true },
      { name: 'duration', label: 'Apprenticeship Duration', type: 'select', options: APPRENTICESHIP_DURATIONS, required: true },
      { name: 'resume', label: 'Resume (PDF or image, optional)', type: 'file', accept: '.pdf,.jpg,.jpeg,.png,.webp,.avif', required: false },
      { name: 'message', label: 'Why this Apprenticeship?', type: 'textarea', placeholder: 'Tell us about your interest and goals...', required: false },
    ],
  },
  contact: {
    schema: contactFormSchema,
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      subject: '',
      message: '',
    },
    submitFn: apiService.submitContact,
    successMessage: 'Message sent successfully! We will get back to you within 24 hours.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: 'Enter 10-digit mobile number', required: true },
      { name: 'subject', label: 'Subject', type: 'select', options: CONTACT_SUBJECTS, required: true },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Describe your query in detail...', required: true },
    ],
  },
  courseEnquiry: {
    schema: courseEnquirySchema,
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      course: '',
      preferredBatch: '',
      message: '',
    },
    submitFn: apiService.submitEnquiry,
    successMessage: 'Course enquiry submitted! Our counselor will call you with details.',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', required: true },
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email', required: true },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', placeholder: 'Enter 10-digit mobile number', required: true },
      { name: 'course', label: 'Course', type: 'select', options: COURSE_OPTIONS, required: true },
      { name: 'preferredBatch', label: 'Preferred Batch', type: 'select', options: BATCH_TIMINGS, required: false },
      { name: 'message', label: 'Message (Optional)', type: 'textarea', placeholder: 'Any specific questions...', required: false },
    ],
  },
};

function renderField({ register, errors, field }) {
  const error = errors[field.name]?.message;

  switch (field.type) {
    case 'select':
      return (
        <Select
          {...register(field.name)}
          label={field.label}
          error={error}
          options={field.options?.map(opt => ({ value: opt, label: opt })) || []}
          placeholder={field.placeholder}
          required={field.required}
        />
      );
    case 'textarea':
      return (
        <Textarea
          {...register(field.name)}
          label={field.label}
          error={error}
          placeholder={field.placeholder}
          required={field.required}
        />
      );
    case 'file':
      return (
        <div className="w-full">
          <label className="label-field">{field.label} {field.required && <span className="text-red-500">*</span>}</label>
          <input
            {...register(field.name)}
            type="file"
            accept={field.accept}
            className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-medium file:bg-progix-purple/10 file:text-progix-purple hover:file:bg-progix-purple/20"
            aria-describedby={error ? `${field.name}-error` : undefined}
          />
          {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
        </div>
      );
    case 'date':
      return (
        <Input
          {...register(field.name)}
          type="date"
          label={field.label}
          error={error}
          placeholder={field.placeholder}
          required={field.required}
          min={new Date().toISOString().split('T')[0]}
        />
      );
    default:
      return (
        <Input
          {...register(field.name)}
          type={field.type}
          label={field.label}
          error={error}
          placeholder={field.placeholder}
          required={field.required}
        />
      );
  }
}

export function DynamicForm({ formType, onSuccess, className = '', submitButtonText }) {
  const { success, error: toastError } = useToast();
  const config = formConfigs[formType] || formConfigs.enquiry;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(config.schema),
    defaultValues: config.defaultValues,
  });

  if (!formConfigs[formType]) {
    return <div className="text-red-500">Invalid form type: {formType}</div>;
  }

  const onSubmit = async (data) => {
    try {
      await config.submitFn(data);
      success(config.successMessage);
      if (onSuccess) onSuccess(data);
      reset();
    } catch (err) {
      toastError(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <Card className={className}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {config.fields.map((field, index) => (
          <div key={index}>
            {renderField({ register, errors, field })}
          </div>
        ))}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
          className="pt-2"
        >
          {submitButtonText || config.successMessage.split('!')[0]}
        </Button>
      </form>
    </Card>
  );
}

export function EnquiryForm({ className, onSuccess }) {
  return <DynamicForm formType="enquiry" className={className} onSuccess={onSuccess} submitButtonText="Submit Enquiry" />;
}

export function DemoBookingForm({ className, onSuccess }) {
  return <DynamicForm formType="demoBooking" className={className} onSuccess={onSuccess} submitButtonText="Book Free Offline Demo" />;
}

export function ApprenticeshipForm({ className, onSuccess }) {
  return <DynamicForm formType="internship" className={className} onSuccess={onSuccess} submitButtonText="Apply for Apprenticeship" />;
}

export function InternshipForm({ className, onSuccess }) {
  return <ApprenticeshipForm className={className} onSuccess={onSuccess} />;
}

export function ContactForm({ className, onSuccess }) {
  return <DynamicForm formType="contact" className={className} onSuccess={onSuccess} submitButtonText="Send Message" />;
}

export function CourseEnquiryForm({ className, onSuccess, initialCourse }) {
  const config = formConfigs.courseEnquiry;
  const { success, error: toastError } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(config.schema),
    defaultValues: { ...config.defaultValues, course: initialCourse || '' },
  });

  const onSubmit = async (data) => {
    try {
      await config.submitFn(data);
      success(config.successMessage);
      if (onSuccess) onSuccess(data);
      reset();
    } catch (err) {
      toastError(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <Card className={className}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <Input
          {...register('fullName')}
          label="Full Name"
          error={errors.fullName?.message}
          placeholder="Enter your full name"
          required
        />
        <Input
          {...register('email')}
          type="email"
          label="Email Address"
          error={errors.email?.message}
          placeholder="Enter your email"
          required
        />
        <Input
          {...register('mobile')}
          type="tel"
          label="Mobile Number"
          error={errors.mobile?.message}
          placeholder="Enter 10-digit mobile number"
          required
        />
        <Select
          {...register('course')}
          label="Course"
          error={errors.course?.message}
          options={COURSE_OPTIONS.map(opt => ({ value: opt, label: opt }))}
          placeholder="Select a course"
          required
        />
        <Select
          {...register('preferredBatch')}
          label="Preferred Batch"
          options={BATCH_TIMINGS.map(opt => ({ value: opt, label: opt }))}
          placeholder="Select preferred batch timing"
        />
        <Textarea
          {...register('message')}
          label="Message (Optional)"
          placeholder="Any specific questions about the course..."
          rows={3}
        />
        <Button type="submit" variant="primary" fullWidth loading={isSubmitting}>
          Submit Enquiry
        </Button>
      </form>
    </Card>
  );
}
