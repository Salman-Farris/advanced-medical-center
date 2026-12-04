import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader';
import { PlaceholderNotice } from '../components/common/PlaceholderNotice';
import { DoctorCard } from '../components/doctors/DoctorCard';
import { DEPARTMENTS, DOCTORS } from '../data/clinicData';

export function DoctorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedDepartment = searchParams.get('department') || 'All';

  const filterOptions = ['All', ...DEPARTMENTS.map((d) => d.name)];

  const filteredDoctors =
    selectedDepartment === 'All'
      ? DOCTORS
      : DOCTORS.filter((doc) => doc.department === selectedDepartment);

  const handleSelectDepartment = (dept) => {
    if (dept === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ department: dept });
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Clinical Team"
        title="Our Doctors & Clinical Leads"
        description="Meet our multidisciplinary clinical team structure across General Medicine, Pediatrics, Maternity, Laboratory, Pharmacy, and Emergency Care."
        breadcrumbCurrent="Our Doctors"
      />

      <section className="py-12 sm:py-16 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PlaceholderNotice
            title="Clinician Profiles Are Clearly Labelled Placeholders"
            message="To avoid inventing medical credentials or real staff details, all doctor names, qualifications, photographs, and schedules below are placeholders ready to be replaced with Advanced Medical Center’s verified medical staff directory."
          />

          {/* Department Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter doctors by department"
            className="mt-8 flex flex-wrap gap-2"
          >
            {filterOptions.map((dept) => {
              const active = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectDepartment(dept)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-clinic-green-900 text-white shadow-xs'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-clinic-green-50 hover:text-clinic-green-900'
                  }`}
                >
                  {dept === 'All' ? 'All Departments' : dept}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
