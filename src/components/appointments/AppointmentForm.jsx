import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { DEPARTMENTS } from '../../data/clinicData';

const TIME_SLOTS = [
  '08:00 AM – 09:00 AM',
  '09:00 AM – 10:00 AM',
  '10:00 AM – 11:00 AM',
  '11:00 AM – 12:00 PM',
  '01:00 PM – 02:00 PM',
  '02:00 PM – 03:00 PM',
  '03:00 PM – 04:00 PM',
  '04:00 PM – 05:00 PM',
];

function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentForm() {
  const [searchParams] = useSearchParams();
  const initialDepartment = searchParams.get('department') || '';
  const initialDoctor = searchParams.get('doctor') || '';

  const validDeptMatch = DEPARTMENTS.find(
    (d) => d.name.toLowerCase() === initialDepartment.toLowerCase()
  );

  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    department: validDeptMatch ? validDeptMatch.name : '',
    preferredDate: '',
    preferredTime: '',
    reason: initialDoctor ? `Requested consultation with ${initialDoctor}: ` : '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const validateField = (name, value) => {
    const trimmed = value.trim();
    switch (name) {
      case 'patientName':
        if (!trimmed) return 'Please enter the patient’s full name.';
        if (trimmed.length < 3) return 'Patient name must be at least 3 characters.';
        return '';
      case 'phone': {
        if (!trimmed) return 'Please provide a valid phone number.';
        const digitsOnly = trimmed.replace(/[^\d]/g, '');
        if (digitsOnly.length < 9 || digitsOnly.length > 15) {
          return 'Enter a valid phone number (e.g., 024 000 0000 or +233 24 000 0000).';
        }
        return '';
      }
      case 'email': {
        if (!trimmed) return 'Please enter an email address for appointment updates.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
        return '';
      }
      case 'department':
        if (!trimmed) return 'Please select a medical department.';
        return '';
      case 'preferredDate': {
        if (!trimmed) return 'Please choose a preferred appointment date.';
        if (trimmed < getTodayIsoDate()) {
          return 'Preferred date cannot be in the past.';
        }
        return '';
      }
      case 'preferredTime':
        if (!trimmed) return 'Please select a preferred appointment time slot.';
        return '';
      case 'reason':
        if (!trimmed) return 'Please briefly describe the reason for your visit.';
        if (trimmed.length < 10) {
          return 'Please provide at least 10 characters describing your symptoms or inquiry.';
        }
        return '';
      default:
        return '';
    }
  };

  const validateAll = () => {
    const nextErrors = {};
    Object.keys(formData).forEach((key) => {
      const msg = validateField(key, formData[key]);
      if (msg) nextErrors[key] = msg;
    });
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.keys(formData).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const validationErrors = validateAll();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      const el = document.getElementById(`field-${firstErrorField}`);
      if (el) el.focus();
      return;
    }

    const referenceCode = `AMC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRecord({
      ...formData,
      referenceCode,
      submittedAt: new Date().toLocaleString(),
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormData({
      patientName: '',
      phone: '',
      email: '',
      department: '',
      preferredDate: '',
      preferredTime: '',
      reason: '',
    });
    setErrors({});
    setTouched({});
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-sm animate-fade-up"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-clinic-green-50 text-clinic-green-600">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-clinic-green-50 px-3 py-0.5 text-xs font-semibold text-clinic-green-700">
              Appointment Request Validated
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-clinic-green-950">
              Thank You, {submittedRecord.patientName}
            </h3>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Your appointment request summary has been prepared (Reference:{' '}
              <strong className="text-clinic-green-900">{submittedRecord.referenceCode}</strong>).
              Please note this website form demonstrates client-side booking validation; connect it
              to the clinic’s live reception desk or WhatsApp/phone confirmation workflow before
              production launch.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Department
            </dt>
            <dd className="mt-0.5 font-semibold text-clinic-green-950">
              {submittedRecord.department}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Preferred Date & Time
            </dt>
            <dd className="mt-0.5 font-semibold text-clinic-green-950">
              {submittedRecord.preferredDate} • {submittedRecord.preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Phone Number
            </dt>
            <dd className="mt-0.5 font-medium text-slate-800">{submittedRecord.phone}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Email Address
            </dt>
            <dd className="mt-0.5 font-medium text-slate-800 break-all">
              {submittedRecord.email}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Reason for Appointment
            </dt>
            <dd className="mt-0.5 text-slate-700">{submittedRecord.reason}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl bg-clinic-green-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-clinic-green-700"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Submit Another Request</span>
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2';
  const getInputClass = (field) =>
    `${inputBase} ${
      errors[field]
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
        : 'border-slate-200 focus:border-clinic-green-700 focus:ring-emerald-100'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-clinic-green-950 sm:text-2xl">
            Appointment Request Form
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            All fields marked with <span className="text-rose-600 font-semibold">*</span> are
            required.
          </p>
        </div>
        <CalendarCheck2 className="hidden h-8 w-8 text-clinic-green-600 sm:block" aria-hidden="true" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Patient Name */}
        <div className="sm:col-span-2">
          <label htmlFor="field-patientName" className="block text-sm font-semibold text-slate-800">
            Patient Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="field-patientName"
            name="patientName"
            type="text"
            autoComplete="name"
            placeholder="Enter patient full name"
            value={formData.patientName}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? 'error-patientName' : undefined}
            className={getInputClass('patientName')}
          />
          {errors.patientName && (
            <p id="error-patientName" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.patientName}</span>
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="field-phone" className="block text-sm font-semibold text-slate-800">
            Phone Number <span className="text-rose-600">*</span>
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g., +233 24 000 0000"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className={getInputClass('phone')}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="field-email" className="block text-sm font-semibold text-slate-800">
            Email Address <span className="text-rose-600">*</span>
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="patient@example.com"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={getInputClass('email')}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Department */}
        <div className="sm:col-span-2">
          <label htmlFor="field-department" className="block text-sm font-semibold text-slate-800">
            Department <span className="text-rose-600">*</span>
          </label>
          <select
            id="field-department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.department)}
            aria-describedby={errors.department ? 'error-department' : undefined}
            className={getInputClass('department')}
          >
            <option value="">Select a medical department...</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept.id} value={dept.name}>
                {dept.name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p id="error-department" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.department}</span>
            </p>
          )}
        </div>

        {/* Preferred Appointment Date */}
        <div>
          <label
            htmlFor="field-preferredDate"
            className="block text-sm font-semibold text-slate-800"
          >
            Preferred Appointment Date <span className="text-rose-600">*</span>
          </label>
          <input
            id="field-preferredDate"
            name="preferredDate"
            type="date"
            min={getTodayIsoDate()}
            value={formData.preferredDate}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? 'error-preferredDate' : undefined}
            className={getInputClass('preferredDate')}
          />
          {errors.preferredDate && (
            <p
              id="error-preferredDate"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredDate}</span>
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="field-preferredTime"
            className="block text-sm font-semibold text-slate-800"
          >
            Preferred Time <span className="text-rose-600">*</span>
          </label>
          <div className="relative">
            <select
              id="field-preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={errors.preferredTime ? 'error-preferredTime' : undefined}
              className={getInputClass('preferredTime')}
            >
              <option value="">Select preferred time window...</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
          {errors.preferredTime ? (
            <p
              id="error-preferredTime"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.preferredTime}</span>
            </p>
          ) : (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exact slot confirmed by clinic reception.</span>
            </p>
          )}
        </div>

        {/* Reason for Appointment */}
        <div className="sm:col-span-2">
          <label htmlFor="field-reason" className="block text-sm font-semibold text-slate-800">
            Reason for Appointment <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="field-reason"
            name="reason"
            rows={4}
            placeholder="Briefly describe symptoms, follow-up needs, lab request, or maternal/pediatric checkup..."
            value={formData.reason}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? 'error-reason' : undefined}
            className={getInputClass('reason')}
          />
          {errors.reason && (
            <p id="error-reason" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.reason}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          For urgent medical emergencies, please visit Emergency Care immediately rather than
          submitting this form.
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-clinic-green-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-clinic-green-900/20 transition-all hover:bg-clinic-green-700 active:scale-[0.99] cursor-pointer"
        >
          <CalendarCheck2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          <span>Submit Appointment Request</span>
        </button>
      </div>
    </form>
  );
}
