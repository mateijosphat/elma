import React, { useState, useEffect } from 'react';
import {
  Home, ClipboardList, ConciergeBell, User, FileText, DollarSign, BarChart3,
  ArrowRight, Save, Microscope, Activity, LogOut, PieChart, UserPlus, Users,
  Printer, Zap, CreditCard, Menu, Pencil, Trash2, X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import './ElmaHealthcare.css';

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const existingServices = [
  'Follow-up Visit', 'Treatment Continuation', 'Lab Results Review',
  'Prescription Refill', 'Medical Certificate', 'General Check-up', 'New treatment',
];
const outpatientServices = ['Consultation', 'Treatment Follow-up', 'Vaccination', 'Check-up', 'Wound Dressing', 'Injection Services'];
const inpatientServices = ['Admission', 'Surgery', 'Observation', 'Post-operative Care', 'Maternity Services'];
const otherServices = [
  { name: 'Buying Drugs', hasMethod: false },
  { name: 'Circumcision', hasMethod: true },
  { name: 'Family Planning', hasMethod: true, isFP: true },
  { name: 'Lab Tests', hasMethod: false },
  { name: 'Dental', hasMethod: true },
  { name: 'Physiotherapy', hasMethod: false },
];

const vaccineTypes = ['COVID-19', 'Hepatitis B', 'Tetanus', 'BCG', { value: 'polio', label: 'Polio' }, 'Measles', 'Yellow Fever'];
const surgeryTypes = ['Minor Surgery', 'Major Surgery', 'Emergency Surgery', 'Caesarean Section', 'Appendectomy'];
const maternityServices = [{ value: 'Antenatal Care', label: 'Antenatal Care (ANC)' }, 'Delivery (Normal)', 'Delivery (C-Section)', 'Postnatal Care (PNC)'];
const familyPlanningMethods = [
  'Birth Control Pills', 'Injectable (Depo-Provera)', 'Implants (Jadelle)', 'IUD (Copper-T)',
  'Condoms', 'Tubal Ligation', 'Vasectomy', 'Natural Planning', 'Emergency Contraception',
];
const circumcisionTypes = ['Medical Circumcision (Adult)', 'Medical Circumcision (Child)', 'Traditional Method', 'PrePex Method'];
const dentalServices = ['Tooth Extraction', 'Dental Filling', 'Root Canal', 'Teeth Cleaning', 'Tooth Whitening', 'Dentures'];

const receptionFields = [
  { label: 'Full Name *', type: 'text', id: 'fullname', placeholder: 'Enter full name' },
  { label: 'Residence *', type: 'text', id: 'residence', placeholder: 'Enter address' },
  { label: 'Phone Number *', type: 'tel', id: 'tel', placeholder: '+254...' },
];

const biodataFields = [
  { label: 'Date of Birth', type: 'date', id: 'date' },
  { label: 'Gender', type: 'select', id: 'gender', options: [' ', 'Male', 'Female', 'Other'] },
  { label: 'Next of Kin (Full Name)', type: 'text', id: 'kinname', placeholder: 'Next of kin full name' },
  { label: 'Next of Kin Contact', type: 'tel', id: 'kincontact', placeholder: 'Next of kin phone' },
  { label: 'Relationship to Patient', type: 'select', id: 'relationship', options: [' ', 'Spouse', 'Parent', 'Sibling', 'Child', 'Friend', 'Guardian'] },
  { label: 'Blood Group', type: 'select', id: 'blood', options: [' ', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'] },
];

const clinicalFields = [
  { label: 'Chief Complaint *', type: 'select', id: 'complaint', options: [' ', 'Fever', 'Headache', 'Cough', 'Abdominal Pain', 'Chest Pain', 'Dizziness', 'Others (Specify below)'], hasTextarea: true },
  { label: 'History of Present Illness', type: 'textarea', id: 'historypresent', placeholder: 'When did symptoms start? Duration? Progression?', rows: 3 },
  { label: 'PMHx (Past Medical History)', type: 'select', id: 'historypast', options: [' ', 'Diabetes', 'Hypertension', 'Asthma', 'HIV/AIDS', 'Tuberculosis', 'Heart Disease', 'None', 'Others (Specify below)'], hasTextarea: true },
  { label: 'Socio-Economic History', type: 'textarea', id: 'social', placeholder: 'Occupation, lifestyle, living conditions...', rows: 2 },
];

const vitalFields = [['BP', '120/80'], ['Temp', '37.5°C'], ['Pulse', '72 bpm'], ['RR', '18/min'], ['SpO2', '98%'], ['Weight', '70kg']];
const diagnosisOptions = [' ', 'Malaria', 'URTI', 'Gastroenteritis', 'UTI', 'Pneumonia', 'Hypertension', 'Diabetes', 'Others (Specify below)'];
const investigationOptions = ['MRDT', 'Stool', 'PDT', 'HIV Test', 'Urinalysis', 'Blood Tests', 'X-Ray', 'Ultrasound', 'Others'];
const bloodTestOptions = [
  { value: 'haemogram/complete blood count', label: 'Haemogram / Complete Blood Count' },
  { value: 'blood glucose', label: 'Blood Glucose' },
  { value: 'liver function tests', label: 'Liver Function Tests' },
  { value: 'renal function tests', label: 'Renal Function Tests' },
  { value: 'lipid profile', label: 'Lipid Profile' },
];
const paymentMethods = ['M-PESA', 'Cash', 'Card', 'Insurance'];

const sectionTitles = {
  dashboard: 'Doctor Dashboard',
  receptionist: 'Enter patient details',
  Queue: 'Queue',
  service: 'Service Type Selection',
  biodata: 'Patient Registration',
  clinical: 'Clinical Information',
  billing: 'Billing Section',
  reports: 'Reports Module',
  'Today patients': 'Today patients',
  'Follow ups': 'Follow ups',
  'Pending payments': 'Pending payments',
  'Total patients': 'Total patients',
  Charts: 'Charts',
};

const doctorMenu = [
  { icon: User, label: 'Queue', section: 'Queue' },
  { icon: ClipboardList, label: 'Service Type', section: 'service' },
  { icon: User, label: 'Bio-Data', section: 'biodata' },
  { icon: FileText, label: 'Clinical Info', section: 'clinical' },
  { icon: DollarSign, label: 'Billing', section: 'billing' },
  { icon: BarChart3, label: 'Reports', section: 'reports' },
  { icon: FileText, label: 'Today patients', section: 'Today patients' },
  { icon: FileText, label: 'Follow ups', section: 'Follow ups' },
  { icon: FileText, label: 'Pending payments', section: 'Pending payments' },
  { icon: FileText, label: 'Total patients', section: 'Total patients' },
  { icon: PieChart, label: 'Charts', section: 'Charts' },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const isBlank = (v) => v == null || v === '' || v === ' ';

const parseJSON = (str) => {
  try { return JSON.parse(str) || {}; } catch { return {}; }
};

const notifyError = (message, autoClose = 5000) =>
  toast.error(message, { position: 'top-right', autoClose, style: { backgroundColor: 'red', color: 'white' } });

const notifySuccess = (message, backgroundColor = 'blue', autoClose = 3000) =>
  toast.success(message, { position: 'top-right', autoClose, style: { backgroundColor, color: 'white' } });

const patientColumns = [
  { label: 'Name', key: 'name' },
  { label: 'Patient number', key: 'patientnumber' },
  { label: 'Residence', key: 'residence' },
  { label: 'Phone', key: 'phone' },
  { label: 'Date of Birth', key: 'dateofbirth' },
  { label: 'Gender', key: 'gender' },
  { label: 'Next of Kin', key: 'namekin' },
  { label: 'Next of kin phone', key: 'phonekin' },
  { label: 'Relationship', key: 'relationshiptopatient' },
  { label: 'Blood group', key: 'bloodgroup' },
  { label: 'Patient type', key: 'patienttype' },
  { label: 'Selected service', key: 'selectedservice' },
  { label: 'Method', key: 'servicetype' },
  { label: 'Complaint', key: 'complaint' },
  { label: 'Complaint details', key: 'complaintdetails' },
  { label: 'Past history', key: 'pasthistory' },
  { label: 'Past history details', key: 'pasthistorydetails' },
  { label: 'Present history', key: 'presenthistory' },
  { label: 'Socio-economic', key: 'socioeconomic' },
  {
    label: 'Vitals',
    render: (d) => (
      <ul className="cell-list">
        {Object.entries(parseJSON(d.vitals)).map(([k, v]) => <li key={k}>{k} {v}</li>)}
      </ul>
    ),
  },
  { label: 'Diagnosis', key: 'diagnosis' },
  { label: 'Diagnosis details', key: 'diagnosisdetails' },
  {
    label: 'Investigations',
    render: (d) => (
      <ul className="cell-list">
        {Object.keys(parseJSON(d.investigations)).map((k) => <li key={k}>{k}</li>)}
      </ul>
    ),
  },
  { label: 'Treatment', key: 'treatment' },
  { label: 'Payment status', key: 'paymentstatus' },
  { label: 'Amount', key: 'amount' },
  { label: 'Method of payment', key: 'method' },
  { label: 'Transaction code', key: 'code' },
];

// Fields shown in the edit modal (flat columns only - vitals/investigations are JSON)
const editableFields = patientColumns.filter((c) => c.key);
const longTextKeys = [
  'complaintdetails', 'pasthistorydetails', 'presenthistory',
  'socioeconomic', 'diagnosisdetails', 'treatment',
];
const editSelectOptions = {
  gender: ['Male', 'Female', 'Other'],
  bloodgroup: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
  relationshiptopatient: ['Spouse', 'Parent', 'Sibling', 'Child', 'Friend', 'Guardian'],
  paymentstatus: ['Paid', 'Not Paid'],
  method: paymentMethods,
};

/* ------------------------------------------------------------------ */
/* Small presentational components                                     */
/* ------------------------------------------------------------------ */
const Options = ({ items, placeholder }) => (
  <>
    {placeholder && <option value=" ">{placeholder}</option>}
    {items.map((o) => {
      const value = typeof o === 'string' ? o : o.value;
      const label = typeof o === 'string' ? o : o.label;
      return <option key={value} value={value}>{label}</option>;
    })}
  </>
);

const RadioList = ({ name, items, onChange }) => (
  <div className="radio-list">
    {items.map((item) => (
      <label key={item} className="radio-item">
        <input type="radio" name={name} value={item} onChange={() => onChange(item)} />
        <span>{item}</span>
      </label>
    ))}
  </div>
);

const SubPanel = ({ tone, label, children }) => (
  <div className={`subpanel subpanel--${tone}`}>
    <label className="subpanel-label">{label}</label>
    {children}
  </div>
);

const ActionButton = ({ icon: Icon, label, onClick, className = 'btn btn-primary' }) => (
  <button className={className} onClick={onClick}>
    <Icon size={20} /> {label}
  </button>
);

const EditPatientModal = ({ form, onChange, onVitalChange, onToggleInvestigation, onFollowUpChange, onSave, onClose }) => {
  const vitalValues = form.vitals || {};
  const selectedInvestigations = form.investigations || {};
  // include any saved investigation that is not in the standard list
  const investigationItems = [
    ...investigationOptions,
    ...Object.keys(selectedInvestigations).filter((k) => !investigationOptions.includes(k)),
  ];

  return (
  <div className="modal-overlay" onClick={onClose}>
    <div
      className="modal-dialog modal-dialog--wide"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-patient-title"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="modal-header">
        <h3 id="edit-patient-title" className="modal-title">Edit patient record</h3>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
      </div>

      <div className="modal-body">
        <div className="edit-grid">
          {editableFields.map((field) => {
            const value = form[field.key] ?? '';
            const selectItems = editSelectOptions[field.key];
            const isLong = longTextKeys.includes(field.key);
            return (
              <div key={field.key} className={`field${isLong ? ' field--full' : ''}`}>
                <label className="label" htmlFor={`edit-${field.key}`}>{field.label}</label>
                {selectItems ? (
                  <select
                    className="select"
                    id={`edit-${field.key}`}
                    name={field.key}
                    value={value}
                    onChange={onChange}
                  >
                    {!selectItems.includes(value) && <option value={value}>{value || '-- Select --'}</option>}
                    <Options items={selectItems} />
                  </select>
                ) : isLong ? (
                  <textarea
                    className="textarea"
                    id={`edit-${field.key}`}
                    name={field.key}
                    rows={2}
                    value={value}
                    onChange={onChange}
                  />
                ) : (
                  <input
                    className="input"
                    type="text"
                    id={`edit-${field.key}`}
                    name={field.key}
                    value={value}
                    onChange={onChange}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="edit-section">
          <label className="label">Vitals</label>
          <div className="grid-3 grid-3--vitals">
            {vitalFields.map(([label, placeholder]) => (
              <div key={label} className="vital-field">
                <label className="label" htmlFor={`edit-vital-${label}`}>{label}</label>
                <input
                  className="input input--sm"
                  type="text"
                  id={`edit-vital-${label}`}
                  name={label}
                  value={vitalValues[label] ?? ''}
                  placeholder={placeholder}
                  onChange={onVitalChange}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="edit-section">
          <label className="label">Investigations</label>
          <div className="grid-4 grid-4--investigations">
            {investigationItems.map((inv) => (
              <label key={inv} className="check-item">
                <input
                  type="checkbox"
                  name={inv}
                  checked={inv in selectedInvestigations}
                  onChange={onToggleInvestigation}
                />
                <span>{inv}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="edit-section">
          <label className="check-item check-item--bordered">
            <input type="checkbox" checked={form.followup === 'on'} onChange={onFollowUpChange} />
            <span><b>Follow up</b></span>
          </label>
        </div>
      </div>

      <div className="modal-footer">
        <button className="btn btn-gray" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={onSave}>
          <Save size={18} /> Save changes
        </button>
      </div>
    </div>
  </div>
  );
};

const ConfirmDeleteModal = ({ record, onConfirm, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div
      className="modal-dialog modal-dialog--narrow"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-patient-title"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="modal-header">
        <h3 id="delete-patient-title" className="modal-title">Delete this patient record?</h3>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={20} />
        </button>
      </div>

      <div className="modal-body">
        <p className="confirm-text">
          You are about to delete the record for <b>{record.name}</b>
          {record.patientnumber ? <> (patient number <b>{record.patientnumber}</b>)</> : null}.
          This cannot be undone.
        </p>
      </div>

      <div className="modal-footer">
        <button className="btn btn-gray" onClick={onClose}>Keep record</button>
        <button className="btn btn-danger" onClick={onConfirm}>
          <Trash2 size={18} /> Delete record
        </button>
      </div>
    </div>
  </div>
);

const MedicalCard = ({ name, patientnumber, dateofbirth, phone, residence, registered, onClose }) => (
  <div className="modal-overlay">
    <div className="medical-card">
      <div className="mc-top">
        <div className="mc-brand">
          <img src="/elma.jpg" className="mc-logo" alt="Elma Healthcare logo" />
          <div>
            <h2 className="mc-title">ELMA HEALTHCARE</h2>
            <p className="mc-text">Mazeras - City side, Rabai</p>
          </div>
        </div>
        <p className="mc-text">Tel: 0768433926</p>
      </div>

      <div className="mc-body">
        <div className="mc-patient">
          <div className="mc-avatar"><User size={40} /></div>
          <h3 className="mc-name">{name}</h3>
          <p className="mc-number"><b>Patient Number:</b> {patientnumber}</p>
        </div>
        {[
          ['Date of Birth', dateofbirth],
          ['Phone', phone],
          ['Residence', residence],
          ['Registered date', registered],
        ].map(([label, value]) => (
          <div key={label} className="mc-row">
            <span>{label}:</span>
            <span>{value}</span>
          </div>
        ))}
      </div>

      <div className="mc-actions no-print">
        <button className="btn btn-primary" onClick={() => window.print()}>
          <Printer size={16} /> Print Card
        </button>
        <button className="btn btn-gray" onClick={onClose}>Close</button>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */
const ElmaHealthcare = () => {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [patientType, setPatientType] = useState('');
  const [isExistingPatient, setIsExistingPatient] = useState(false);
  const [showFamilyPlanning, setShowFamilyPlanning] = useState(false);
  const [showServiceMethods, setShowServiceMethods] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [showVitals, setShowVitals] = useState(false);
  const [showInvestigation, setShowInvestigation] = useState(false);
  const [showMedicalCard, setShowMedicalCard] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [nameLetters, setNameLetters] = useState('');
  const [results, setResults] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState({});
  const [selected, setSelected] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [searchButton, setSearchButton] = useState(false);

  // form state
  const [select, setSelect] = useState({});
  const [input, setInput] = useState({});
  const [selectOne, setSelectOne] = useState({});
  const [inputOne, setInputOne] = useState({});
  const [vitals, setVitals] = useState({});
  const [general, setGeneral] = useState({});
  const [diagnosis, setDiagnosis] = useState({});
  const [diagnosisDetails, setDiagnosisDetails] = useState({});
  const [investigate, setInvestigate] = useState({});
  const [checkBlood, setCheckBlood] = useState({});
  const [treatment, setTreatment] = useState({});
  const [payment, setPayment] = useState({});
  const [vaccine, setVaccine] = useState({});
  const [servicesType, setServicesType] = useState({});
  const [follow, setFollow] = useState({});

  // dashboard data
  const [todayPatients, setTodayPatients] = useState(0);
  const [todayPatientsList, setTodayPatientsList] = useState([]);
  const [totalPatients, setTotalPatients] = useState([]);
  const [pendingPatients, setPendingPatients] = useState([]);
  const [pendingPayment, setPendingPayment] = useState(0);
  const [followList, setFollowList] = useState([]);
  const [followTotal, setFollowTotal] = useState(0);
  const [queue, setQueue] = useState([]);
  const [cardData, setCardData] = useState({});
  const [editRecord, setEditRecord] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [deleteRecord, setDeleteRecord] = useState(null);
  const [jan, setJan] = useState(0);
  const [feb, setFeb] = useState(0);
  const [mar, setMar] = useState(0);
  const [apr, setApr] = useState(0);
  const [may, setMay] = useState(0);
  const [jun, setJun] = useState(0);
  const [jul, setJul] = useState(0);
  const [aug, setAug] = useState(0);
  const [sep, setSep] = useState(0);
  const [oct, setOct] = useState(0);
  const [nov, setNov] = useState(0);
  const [dec, setDec] = useState(0);
  const [janRevenue, setJanRevenue] = useState(0);
  const [febRevenue, setFebRevenue] = useState(0);
  const [marRevenue, setMarRevenue] = useState(0);
  const [aprRevenue, setAprRevenue] = useState(0);
  const [mayRevenue, setMayRevenue] = useState(0);
  const [junRevenue, setJunRevenue] = useState(0);
  const [julRevenue, setJulRevenue] = useState(0);
  const [augRevenue, setAugRevenue] = useState(0);
  const [sepRevenue, setSepRevenue] = useState(0);
  const [octRevenue, setOctRevenue] = useState(0);
  const [novRevenue, setNovRevenue] = useState(0);
  const [decRevenue, setDecRevenue] = useState(0);

  const email = localStorage.getItem('email');
  const name = localStorage.getItem('name');
  const role = localStorage.getItem('role');
  const isDoctor = role === 'doctor';
  const isReceptionist = role === 'receptionist';

  const hasBloodTests = 'Blood Tests' in investigate;

  const patientsChartData = [
    { name: 'Jan', patients: jan },
    { name: 'Feb', patients: feb },
    { name: 'Mar', patients: mar },
    { name: 'Apr', patients: apr },
    { name: 'May', patients: may },
    { name: 'Jun', patients: jun },
    { name: 'Jul', patients: jul },
    { name: 'Aug', patients: aug },
    { name: 'Sep', patients: sep },
    { name: 'Oct', patients: oct },
    { name: 'Nov', patients: nov },
    { name: 'Dec', patients: dec },
  ];
  const revenueChartData = [
    { name: 'Jan', amount: janRevenue },
    { name: 'Feb', amount: febRevenue },
    { name: 'Mar', amount: marRevenue },
    { name: 'Apr', amount: aprRevenue },
    { name: 'May', amount: mayRevenue },
    { name: 'Jun', amount: junRevenue },
    { name: 'Jul', amount: julRevenue },
    { name: 'Aug', amount: augRevenue },
    { name: 'Sep', amount: sepRevenue },
    { name: 'Oct', amount: octRevenue },
    { name: 'Nov', amount: novRevenue },
    { name: 'Dec', amount: decRevenue },
  ];

  /* ---------- generic change handlers ---------- */
  const makeHandler = (setter) => (e) => {
    const { id, value } = e.target;
    setter((prev) => ({ ...prev, [id]: value }));
  };

  const makeToggleHandler = (setter) => (e) => {
    const { id, value, checked } = e.target;
    setter((prev) => {
      const next = { ...prev };
      if (checked) next[id] = value; else delete next[id];
      return next;
    });
  };

  const handleSelect = makeHandler(setSelect);
  const handleInput = makeHandler(setInput);
  const handleSelectOne = makeHandler(setSelectOne);
  const handleInputOne = makeHandler(setInputOne);
  const handleVitals = makeHandler(setVitals);
  const handleGeneral = makeHandler(setGeneral);
  const handleDiagnosis = makeHandler(setDiagnosis);
  const handleDiagnosisDetails = makeHandler(setDiagnosisDetails);
  const handleTreatment = makeHandler(setTreatment);
  const handlePayment = makeHandler(setPayment);
  const handleVaccine = makeHandler(setVaccine);
  const handleServicesType = makeHandler(setServicesType);
  const handleFollow = makeToggleHandler(setFollow);
  const handleInvestigate = makeToggleHandler(setInvestigate);
  const handleBlood = (e) => setCheckBlood({ [e.target.id]: e.target.value });

  const handleService = (service) => {
    setSelectedService(service);
    setShowChoices(service === 'New treatment');
  };

  const goTo = (section) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  /* ---------- patient search / selection ---------- */
  const handleSearch = async (e) => {
    let object = { Query: e.target.value };
    const res = await fetch("https://backend.elmahospital.co.ke/details/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(object),
    });
    const data = await res.json();
    setResults(data.Data);
  };

  const fillPatient = (p) => {
    setInput({
      patientnumber: p.patientnumber,
      name: p.name,
      residence: p.residence,
      phone: p.phone,
      date: p.dateofbirth,
      kinname: p.namekin,
      kincontact: p.phonekin,
    });
    setSelect({
      gender: p.gender,
      relationship: p.relationshiptopatient,
      blood: p.bloodgroup,
    });
    setSearchButton(true);
    setActiveSection('service');
  };

  const handleSelectedPatient = (patient) => {
    setSelectedPatient(patient);
    setSelected(true);
    fillPatient(patient);
    notifySuccess(`Dr. ${name}, You have successfully saved biodata of ${patient.name}`);
  };

  /* ---------- service selection helpers ---------- */
  const handleOtherService = (serviceName) => {
    const service = otherServices.find((s) => s.name === serviceName);
    if (service.isFP) {
      setShowFamilyPlanning(true);
      setSelectedService(service.name);
      setShowServiceMethods(false);
    } else {
      setShowFamilyPlanning(false);
      setSelectedService(service.name);
      setShowServiceMethods(service.hasMethod);
    }
  };

  /* ---------- API calls ---------- */
  const handleReceptionist = async () => {
    const checks = [
      [input.fullname, 'Ensure you have entered patient full name!!!.'],
      [input.residence, 'Ensure you have entered patient place of residence!!!.'],
      [input.tel, 'Ensure you have entered patient mobile number!!!.'],
    ];
    for (const [value, message] of checks) {
      if (isBlank(value)) {
        notifyError(message);
        setActiveSection('receptionist');
        return;
      }
    }

    const res = await fetch("https://backend.elmahospital.co.ke/details/receptionist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input),
    });
    const data = await res.json();
    if (data.Message == 1) {
      setInput({});
      notifySuccess(`${name}, You have sent details of ${data.Name} to doctor in charge`);
    }
    if (data.Message == 2) {
      notifyError(`Patient, ${input.fullname} exists already in today queue ,sent patient to the doctor`, 3000);
    }
    if (data.Message == 3) {
      notifyError('System database failed, try again!!!', 3000);
    }
  };

  const fetchQueue = async () => {
    const res = await fetch('https://backend.elmahospital.co.ke/details/queue');
    const data = await res.json();
    if (data.Message == 1) {
      setQueue(data.Queue);
    }
    if (data.Message == 3) {
      notifyError('System database failed!!!');
    }
  };

  const fetchData = async () => {
    const res = await fetch('https://backend.elmahospital.co.ke/details/fetchdata');
    const data = await res.json();
    if (data.Message == 1) {
      setTodayPatients(data.Today);
      setPendingPayment(data.Pending);
      setTodayPatientsList(data.Todaypatients);
      setTotalPatients(data.Totalpatients);
      setPendingPatients(data.Pendingpatients);
      setFollowList(data.Follow);
      setFollowTotal(data.Followtotal);
    }
    if (data.Message == 2) {
      notifyError('System database failed!!!');
    }
  };

  const fetchAnalysis = async () => {
    const res = await fetch('https://backend.elmahospital.co.ke/details/fetchanalysis');
    const data = await res.json();
    if (data.Message == 1) {
      setJan(data.Jan);
      setFeb(data.Feb);
      setMar(data.Mar);
      setApr(data.Apr);
      setMay(data.May);
      setJun(data.Jun);
      setJul(data.Jul);
      setAug(data.Aug);
      setSep(data.Sep);
      setOct(data.Oct);
      setNov(data.Nov);
      setDec(data.Dec);
      setJanRevenue(data.Janm);
      setFebRevenue(data.Febm);
      setMarRevenue(data.Marm);
      setAprRevenue(data.Aprm);
      setMayRevenue(data.Maym);
      setJunRevenue(data.Junm);
      setJulRevenue(data.Julm);
      setAugRevenue(data.Augm);
      setSepRevenue(data.Sepm);
      setOctRevenue(data.Octm);
      setNovRevenue(data.Novm);
      setDecRevenue(data.Decm);
    }
    if (data.Message == 2) {
      notifyError('System database failed!!!');
    }
  };

  /* ---------- edit / delete patient records ---------- */
  const openEditModal = (row) => {
    const form = {};
    editableFields.forEach((f) => { form[f.key] = row[f.key] ?? ''; });
    form.vitals = parseJSON(row.vitals);
    form.followup = row.followup === 'on' ? 'on' : '';
    form.investigations = parseJSON(row.investigations);
    setEditForm(form);
    setEditRecord(row);
  };

  const handleEditChange = (e) => {
    const { name: field, value } = e.target;
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEditFollowUp = (e) => {
    const { checked } = e.target;
    setEditForm((prev) => ({ ...prev, followup: checked ? 'on' : '' }));
  };

  const handleEditVital = (e) => {
    const { name: vital, value } = e.target;
    setEditForm((prev) => ({ ...prev, vitals: { ...prev.vitals, [vital]: value } }));
  };

  const handleEditInvestigation = (e) => {
    const { name: investigation, checked } = e.target;
    setEditForm((prev) => {
      const next = { ...prev.investigations };
      if (checked) next[investigation] = next[investigation] ?? 'on';
      else delete next[investigation];
      return { ...prev, investigations: next };
    });
  };

  const handleUpdate = async () => {
    if (isBlank(editForm.name)) {
      notifyError('Ensure you have entered patient full name!!!.');
      return;
    }
    // drop vitals that were left empty so the table doesn't show blank entries
    const filledVitals = Object.fromEntries(
      Object.entries(editForm.vitals || {}).filter(([, value]) => !isBlank(value))
    );
    let object = {
      id: editRecord.id,
      patientnumber: editRecord.patientnumber,
      ...editForm,
      vitals: filledVitals,
      followup: editForm.followup === 'on' ? 'on' : null,
    };
    const res = await fetch("https://backend.elmahospital.co.ke/details/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(object),
    });
    const data = await res.json();
    if (data.Message == 1) {
      setEditRecord(null);
      setEditForm({});
      fetchData();
      fetchAnalysis();
      notifySuccess(`Dr. ${name}, You have successfully updated details of ${editForm.name}`);
    }
    if (data.Message == 3) {
      notifyError('System database failed, try again!!!');
    }
  };

  const handleDelete = async () => {
    let id=deleteRecord.id;
    const res = await fetch(`https://backend.elmahospital.co.ke/details/delete/${id}`, {
      method: "DELETE"
    });
    const data = await res.json();
    if (data.Message == 1) {
      const deletedName = deleteRecord.name;
      setDeleteRecord(null);
      fetchData();
      fetchAnalysis();
      fetchQueue();
      notifySuccess(`Dr. ${name}, You have successfully deleted details of ${deletedName}`);
    }
    if (data.Message == 3) {
      notifyError('System database failed, try again!!!');
    }
  };

  const resetForm = () => {
    setSearchButton(false);
    setShowChoices(false);
    setInput({});
    setSelect({});
    setInputOne({});
    setSelectOne({});
    setVitals({});
    setCheckBlood({});
    setFollow({});
    setGeneral({});
    setDiagnosis({});
    setDiagnosisDetails({});
    setInvestigate({});
    setTreatment({});
    setPayment({});
    setActiveSection('dashboard');
  };

  const finishSave = (data, message) => {
    resetForm();
    fetchData();
    fetchAnalysis();
    fetchQueue();
    setCardData(data);
    notifySuccess(message);
    setTimeout(() => setShowMedicalCard(true), 3000);
  };

  const handleSubmit = async () => {
    const service = { patienttype: patientType, selectedservice: selectedService };
    if (selectedService === 'Vaccination') service.servicetype = vaccine.vaccine;
    if (selectedService === 'Circumcision') service.servicetype = servicesType.circumcision;
    if (selectedService === 'Dental') service.servicetype = servicesType.dental;
    if (showFamilyPlanning) service.servicetype = servicesType.planning;

    const biodata = {
      patientnumber: input.patientnumber,
      fullname: input.name,
      residence: input.residence,
      tel: input.phone,
      date: input.date,
      gender: select.gender,
      kinname: input.kinname,
      kincontact: input.kincontact,
      relationship: select.relationship,
      blood: select.blood,
    };

    const clinical = {
      clinicalone: { complaint: selectOne.complaint, historypast: selectOne.historypast },
      clinicaltwo: {
        complaint: inputOne.complaint,
        historypast: inputOne.historypast,
        historypresent: inputOne.historypresent,
        social: inputOne.social,
      },
      clinicalsix: follow.follow,
      clinicalfour: {
        general: general.general,
        diagnosis: diagnosis.diagnosis,
        diagnosisd: diagnosisDetails.diagnosisd,
        investigate: { ...investigate },
        treatment: treatment.treatment,
      },
    };
    if (showVitals) {
      clinical.clinicalthree = vitalFields.reduce((acc, [key]) => ({ ...acc, [key]: vitals[key] }), {});
    }
    if (hasBloodTests) clinical.clinicalfive = checkBlood.bloodtest;

    const billing = {
      payment: payment.payment,
      amount: payment.amount,
      method: payment.method,
      code: payment.code,
    };

    const objectData = { service, biodata, clinical, billing };
    const res = await fetch("https://backend.elmahospital.co.ke/details/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(objectData),
    });
    const data = await res.json();

    if (data.Message == 1) {
      finishSave(data, `Dr. ${name}, You have successfully added details of ${data.name}`);
    }
    if (data.Message == 2) {
      finishSave(data, `Dr. ${name}, You have successfully added details of ${data.name} for ${data.Times} times`);
    }
    if (data.Message == 3) {
      notifyError('System database failed, try again!!!');
    }
  };

  /* ---------- step validation ---------- */
  const validate = (checks, section) => {
    for (const [value, message] of checks) {
      if (isBlank(value)) {
        notifyError(message);
        setActiveSection(section);
        return false;
      }
    }
    return true;
  };

  const handleNext = (parameter) => {
    if (parameter === 'service') {
      const checks = [[patientType, 'Ensure you have selected patient type!!!.']];
      if (selectedService === 'Vaccination') checks.push([vaccine.vaccine, 'Ensure you have selected type of vaccination type!!!.']);
      if (selectedService === 'Circumcision') checks.push([servicesType.circumcision, 'Ensure you have selected type of Circumcision services!!!.']);
      if (selectedService === 'Dental') checks.push([servicesType.dental, 'Ensure you have selected type of Dental services!!!.']);
      if (showFamilyPlanning) checks.push([servicesType.planning, 'Ensure you have selected type of fammily planning services!!!.']);
      checks.push([selectedService, 'Ensure you have selected type of service!!!.']);
      if (validate(checks, 'service')) setActiveSection('biodata');
    }

    if (parameter === 'biodata') {
      const ok = validate([
        [select.gender, 'Ensure you have selected patient gender!!!.'],
        [select.relationship, 'Ensure you have selected patient relation to next of kin!!!.'],
        [select.blood, 'Ensure you have selected patient blood group!!!.'],
        [input.date, 'Ensure you have entered today date!!!.'],
        [input.kinname, 'Ensure you have entered patient next of kin name!!!.'],
        [input.kincontact, 'Ensure you have entered patient next of kin contact!!!.'],
      ], 'biodata');
      if (ok) setActiveSection('clinical');
    }

    if (parameter === 'clinical') {
      const checks = [
        [selectOne.complaint, 'Ensure you have selected patient complaint !!!.'],
        [selectOne.historypast, 'Ensure you have selected patient past history !!!.'],
        [inputOne.social, 'Ensure you have entered patient socio-economic history!!!.'],
        [inputOne.historypresent, 'Ensure you have entered patient current history!!!.'],
        [inputOne.complaint, 'Ensure you have entered patient complaints!!!.'],
        [inputOne.historypast, 'Ensure you have entered patient past history!!!.'],
      ];
      if (showVitals) {
        vitalFields.forEach(([key]) => checks.push([vitals[key], `Ensure you have filled ${key}!!!.`]));
      }
      checks.push(
        [general.general, 'Ensure you have filled General Examination!!!.'],
        [diagnosis.diagnosis, 'Ensure you have filled Diagnosis!!!.'],
        [diagnosisDetails.diagnosisd, 'Ensure you have filled Diagnosis details!!!.'],
      );
      if (showInvestigation) {
        checks.push([Object.keys(investigate).length ? 'ok' : null, 'Ensure you have Selected what to be investigated!!!.']);
        if (hasBloodTests) checks.push([checkBlood.bloodtest, 'Ensure you have Selected blood test to be tested!!!.']);
      }
      checks.push([treatment.treatment, 'Ensure you have filled treatment!!!.']);
      if (validate(checks, 'clinical')) setActiveSection('billing');
    }

    if (parameter === 'billing') {
      const ok = validate([
        [payment.payment, 'Indicate whether patient have paid or not paid!!!.'],
        [payment.amount, 'Indicate amount paid by patient!!!.'],
        [payment.method, 'Indicate method of payment!!!.'],
        [payment.code, 'Enter transaction code!!!.'],
      ], 'billing');
      if (ok) handleSubmit();
    }
  };

  /* ---------- lifecycle ---------- */
  useEffect(() => {
    if (email == null) {
      navigate('/auth');
      return;
    }
    setSelectedDoctor(name);
    if (isReceptionist) setActiveSection('receptionist');
    const initials = (name || '').trim().split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).join('');
    setNameLetters(initials);
    fetchData();
    fetchAnalysis();
    fetchQueue();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = () => {
    toast.success('You have logged out successfully', {
      position: 'top-right',
      autoClose: 5000,
      style: { backgroundColor: 'teal', color: 'white' },
    });
    localStorage.clear();
    navigate(0);
  };

  /* ---------- render helpers ---------- */
  const renderField = (field, onSelectChange, onInputChange) => (
    <div className="field" key={field.id}>
      <label className="label">{field.label}</label>
      {field.type === 'select' ? (
        <select className="select" name={field.id} id={field.id} required onChange={onSelectChange}>
          <Options items={field.options} />
        </select>
      ) : (
        <input
          className="input"
          required
          type={field.type}
          placeholder={field.placeholder}
          id={field.id}
          name={field.id}
          onChange={onInputChange}
        />
      )}
    </div>
  );

  const renderServiceSelector = () => (
    <>
      <div className="form-block">
        <label className="label">Patient Type *</label>
        <select
          className="select"
          value={patientType}
          onChange={(e) => {
            setPatientType(e.target.value);
            setShowFamilyPlanning(false);
            setShowServiceMethods(false);
          }}
        >
          <option value=" ">-- Select Patient Type --</option>
          <option value="outpatient">Outpatient</option>
          <option value="inpatient">In-Patient</option>
          <option value="others">Others</option>
        </select>
      </div>

      {patientType === 'outpatient' && (
        <div className="panel panel--teal">
          <h4 className="panel-title panel-title--teal">Outpatient Services</h4>
          <RadioList
            name="outpatient-service"
            items={outpatientServices}
            onChange={(service) => {
              setSelectedService(service);
              setShowServiceMethods(service === 'Vaccination');
            }}
          />
          {showServiceMethods && selectedService === 'Vaccination' && (
            <SubPanel tone="green" label="Select Vaccine Type">
              <select className="select" name="vaccine" id="vaccine" onChange={handleVaccine}>
                <Options items={vaccineTypes} placeholder="-- Select Vaccine --" />
              </select>
            </SubPanel>
          )}
        </div>
      )}

      {patientType === 'inpatient' && (
        <div className="panel panel--blue">
          <h4 className="panel-title panel-title--blue">In-Patient Services</h4>
          <RadioList
            name="inpatient-service"
            items={inpatientServices}
            onChange={(service) => {
              setSelectedService(service);
              setShowServiceMethods(['Surgery', 'Maternity Services'].includes(service));
            }}
          />
          {showServiceMethods && selectedService === 'Surgery' && (
            <SubPanel tone="blue" label="Surgery Type">
              <select className="select">
                <Options items={surgeryTypes} placeholder="-- Select Surgery --" />
              </select>
            </SubPanel>
          )}
          {showServiceMethods && selectedService === 'Maternity Services' && (
            <SubPanel tone="pink" label="Maternity Service">
              <select className="select">
                <Options items={maternityServices} placeholder="-- Select Service --" />
              </select>
            </SubPanel>
          )}
        </div>
      )}

      {patientType === 'others' && (
        <div className="panel panel--purple">
          <h4 className="panel-title panel-title--purple">Other Services</h4>
          <RadioList name="other-service" items={otherServices.map((s) => s.name)} onChange={handleOtherService} />

          {showFamilyPlanning && (
            <SubPanel tone="green" label="Select Family Planning Method">
              <select className="select" name="planning" id="planning" onChange={handleServicesType}>
                <Options items={familyPlanningMethods} placeholder="-- Select Method --" />
              </select>
            </SubPanel>
          )}
          {showServiceMethods && selectedService === 'Circumcision' && (
            <SubPanel tone="green" label="Circumcision Type">
              <select className="select" name="circumcision" id="circumcision" onChange={handleServicesType}>
                <Options items={circumcisionTypes} placeholder="-- Select Type --" />
              </select>
            </SubPanel>
          )}
          {showServiceMethods && selectedService === 'Dental' && (
            <SubPanel tone="green" label="Dental Service">
              <select className="select" name="dental" id="dental" onChange={handleServicesType}>
                <Options items={dentalServices} placeholder="-- Select Service --" />
              </select>
            </SubPanel>
          )}
        </div>
      )}
    </>
  );

  const renderPatientTable = (rows, { withFollow = false, withFollowStatus = false, withActions = false } = {}) => (
    <div className="table-card">
      <table className="data-table">
        <thead>
          <tr>
            {patientColumns.map((c) => <th key={c.label}>{c.label}</th>)}
            <th>Medical card</th>
            {withFollow && (<><th>Follow up</th><th>Action</th></>)}
            {withFollowStatus && <th>Follow up</th>}
            {withActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((d, i) => (
            <tr key={i}>
              {patientColumns.map((c) => <td key={c.label}>{c.render ? c.render(d) : d[c.key]}</td>)}
              <td>
                <ActionButton
                  icon={CreditCard}
                  label="Medical Card"
                  onClick={() => { setCardData(d); setShowMedicalCard(true); }}
                />
              </td>
              {withFollow && (
                <>
                  <td>{d.followup}</td>
                  <td>
                    <ActionButton icon={Zap} label="Attend to patient" onClick={() => fillPatient(d)} />
                  </td>
                </>
              )}
              {withFollowStatus && <td>{d.followup}</td>}
              {withActions && (
                <td>
                  <div className="row-actions">
                    <ActionButton icon={Pencil} label="Edit" onClick={() => openEditModal(d)} />
                    <ActionButton
                      icon={Trash2}
                      label="Delete"
                      className="btn btn-danger"
                      onClick={() => setDeleteRecord(d)}
                    />
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderChart = (title, data, dataKey) => (
    <>
      <p className="chart-title">{title}</p>
      <div className="chart-box">
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey={dataKey} fill="teal" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );

  const MenuItem = ({ icon: Icon, label, section }) => (
    <div
      className={`menu-item${activeSection === section ? ' menu-item--active' : ''}`}
      onClick={() => goTo(section)}
    >
      <Icon size={20} />
      <span>{label}</span>
    </div>
  );

  /* ---------- JSX ---------- */
  return (
    <div className="app">
      <ToastContainer />

      <div
        className={`sidebar-overlay${sidebarOpen ? ' sidebar-overlay--visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar${sidebarOpen ? ' sidebar--open' : ''}`}>
        <div className="brand">
          <div className="brand-row">
            <img className="brand-logo" src="/elma.jpg" alt="Elma Healthcare logo" />
            <div>
              <h1 className="brand-title">ELMA HEALTHCARE</h1>
              <p className="brand-sub">Mazeras - City side, Rabai</p>
            </div>
          </div>
          <p className="brand-note">Affordable health to all people</p>
          <p className="brand-note">Tel: 0768433926</p>
        </div>

        <nav className="nav">
          {isDoctor && <MenuItem icon={Home} label="Dashboard" section="dashboard" />}
          {isReceptionist && <MenuItem icon={ConciergeBell} label="Receptionist" section="receptionist" />}
          {isDoctor && doctorMenu.map((item) => <MenuItem key={item.section} {...item} />)}
        </nav>
      </aside>

      {/* Main */}
      <main className="main">
        <header className="header">
          <div className="header-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div>
              <h2 className="header-title">{sectionTitles[activeSection]}</h2>
              <p className="header-sub">Tel: {localStorage.getItem('phone')}</p>
            </div>
          </div>
          <div className="header-right">
            <b className="user-name">{isDoctor && 'Dr. '}{selectedDoctor}</b>
            <div className="avatar">{nameLetters}</div>
            <button className="btn btn-danger btn-sm" onClick={logout} aria-label="Log out">
              <LogOut size={16} />
            </button>
          </div>
        </header>

        <div className="content">
          {/* ---------------- Receptionist ---------------- */}
          {isReceptionist && activeSection === 'receptionist' && (
            <div className="card">
              <h3 className="card-title">Reception form</h3>
              <div className="grid-2">
                {receptionFields.map((f) => renderField(f, null, handleInput))}
              </div>
              <button className="btn btn-primary" onClick={handleReceptionist}>Submit</button>
            </div>
          )}

          {/* ---------------- Doctor ---------------- */}
          {isDoctor && (
            <>
              {activeSection === 'dashboard' && (
                <div className="stack-24">
                  <div className="grid-3 grid-3--stats" style={{ marginBottom: 0 }}>
                    {[
                      { label: "Today's Patients", id: 'Today patients', value: todayPatients, tone: 'teal' },
                      { label: 'Pending Payments', id: 'Pending payments', value: pendingPayment, tone: 'orange' },
                      { label: 'Follow-ups', id: 'Follow ups', value: followTotal, tone: 'blue' },
                    ].map((stat) => (
                      <div key={stat.id} className="stat-card" onClick={() => setActiveSection(stat.id)}>
                        <h4 className="stat-label">{stat.label}</h4>
                        <p className={`stat-value stat-value--${stat.tone}`}>{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="card">
                    <h3 className="card-title">Quick Actions</h3>
                    <div className="actions-row">
                      <ActionButton icon={UserPlus} label="New Patient" onClick={() => { setIsExistingPatient(false); setActiveSection('service'); }} />
                      <ActionButton icon={Users} label="Existing Patient" onClick={() => { setIsExistingPatient(true); setActiveSection('service'); }} />
                      <ActionButton icon={BarChart3} label="Reports" onClick={() => setActiveSection('Charts')} />
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'Queue' && (
                <div className="table-card">
                  <table className="data-table">
                    <thead>
                      <tr><th>Name</th><th>Residence</th><th>Phone</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                      {queue.map((d, i) => (
                        <tr key={i}>
                          <td>{d.name}</td>
                          <td>{d.residence}</td>
                          <td>{d.phone}</td>
                          <td>
                            <ActionButton
                              icon={Zap}
                              label="Attend to patient"
                              onClick={() => { setInput(d); setActiveSection('service'); }}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeSection === 'service' && (
                <div className="card">
                  <h3 className="card-title">
                    {isExistingPatient ? 'Existing Patient - Select Service' : 'New Patient - Select Service Type'}
                  </h3>

                  {isExistingPatient ? (
                    <div className="panel-existing">
                      {!selected && (
                        <div>
                          <label className="label">Search Patient</label>
                          <input
                            className="input select--spaced"
                            type="text"
                            onChange={handleSearch}
                            placeholder="Enter Patient ID or Name"
                          />
                          {results.map((value, key) => (
                            <div key={key} className="patient-result" onClick={() => handleSelectedPatient(value)}>
                              <b>Patient name:</b> {value.name}<br />
                              <b>Patient number:</b> {value.patientnumber}<br />
                              <b>Residence:</b> {value.residence}<br />
                              <b>Phone number:</b> {value.phone}<br />
                              <b>Date of birth:</b> {value.dateofbirth}<br />
                              <b>Gender:</b> {value.gender}<br />
                            </div>
                          ))}
                        </div>
                      )}

                      {selected && (
                        <div className="patient-result patient-result--selected">
                          <p className="center-text"><b>Selected Patient</b></p>
                          <b>Patient name:</b> {selectedPatient.name}<br />
                          <b>Patient number:</b> {selectedPatient.patientnumber}<br />
                          <b>Residence:</b> {selectedPatient.residence}<br />
                          <b>Phone number:</b> {selectedPatient.phone}<br />
                          <b>Date of birth:</b> {selectedPatient.dateofbirth}<br />
                          <b>Gender:</b> {selectedPatient.gender}<br />
                        </div>
                      )}

                      <h4 className="panel-title panel-title--blue">Select Service Type</h4>
                      <RadioList name="existing-service" items={existingServices} onChange={handleService} />
                      {showChoices && <div className="form-block" style={{ marginTop: 16 }}>{renderServiceSelector()}</div>}
                    </div>
                  ) : (
                    renderServiceSelector()
                  )}

                  {!searchButton ? (
                    <button className="btn btn-primary btn-next" onClick={() => handleNext(activeSection)}>
                      Next: Bio-Data <ArrowRight size={20} />
                    </button>
                  ) : (
                    <button className="btn btn-primary btn-next" onClick={() => setActiveSection('clinical')}>
                      Next: Clinical info <ArrowRight size={20} />
                    </button>
                  )}
                </div>
              )}

              {activeSection === 'biodata' && (
                <div className="card">
                  <h3 className="card-title">Patient Bio-Data / Registration Form</h3>
                  <div className="grid-2">
                    {biodataFields.map((f) => renderField(f, handleSelect, handleInput))}
                  </div>
                  <button className="btn btn-primary" onClick={() => handleNext(activeSection)}>
                    Next: Clinical Info <ArrowRight size={20} />
                  </button>
                </div>
              )}

              {activeSection === 'clinical' && (
                <div className="card">
                  <h3 className="card-title">Patient Record / Consultation Form</h3>

                  <div className="form-col">
                    {clinicalFields.map((field) => (
                      <div key={field.id}>
                        <label className="label">{field.label}</label>
                        {field.type === 'select' && (
                          <select
                            className={`select${field.hasTextarea ? ' select--spaced' : ''}`}
                            onChange={handleSelectOne}
                            name={field.id}
                            id={field.id}
                          >
                            <Options items={field.options} />
                          </select>
                        )}
                        {(field.type === 'textarea' || field.hasTextarea) && (
                          <textarea
                            className="textarea"
                            onChange={handleInputOne}
                            name={field.id}
                            id={field.id}
                            placeholder={field.placeholder || 'Additional details...'}
                            rows={field.rows || 2}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <h4 className="section-title">Physical Examination</h4>

                  <div className="form-col">
                    <div>
                      <button className="btn btn-primary btn-sm btn-toggle" onClick={() => setShowVitals(!showVitals)}>
                        <Activity size={20} /> Enter Vitals
                      </button>
                      {showVitals && (
                        <div className="grid-3 grid-3--vitals">
                          {vitalFields.map(([label, placeholder]) => (
                            <div key={label} className="vital-field">
                              <label className="label">{label}</label>
                              <input
                                className="input input--sm"
                                type="text"
                                name={label}
                                id={label}
                                onChange={handleVitals}
                                placeholder={placeholder}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="label">General Examination</label>
                      <textarea
                        className="textarea"
                        onChange={handleGeneral}
                        name="general"
                        id="general"
                        placeholder="General appearance, consciousness..."
                        rows={2}
                      />
                    </div>

                    <div>
                      <label className="label">Impression / Diagnosis *</label>
                      <select className="select select--spaced" onChange={handleDiagnosis} name="diagnosis" id="diagnosis">
                        <Options items={diagnosisOptions} />
                      </select>
                      <textarea
                        className="textarea"
                        onChange={handleDiagnosisDetails}
                        placeholder="Diagnosis details..."
                        name="diagnosisd"
                        id="diagnosisd"
                        rows={2}
                      />
                    </div>

                    <div>
                      <button className="btn btn-primary btn-sm btn-toggle" onClick={() => setShowInvestigation(!showInvestigation)}>
                        <Microscope size={20} /> Select Investigations
                      </button>
                      {showInvestigation && (
                        <div className="grid-4 grid-4--investigations">
                          {investigationOptions.map((inv) => (
                            <label key={inv} className="check-item">
                              <input onChange={handleInvestigate} name={inv} id={inv} type="checkbox" />
                              <span>{inv}</span>
                            </label>
                          ))}
                        </div>
                      )}
                      {hasBloodTests && (
                        <SubPanel tone="green" label="Select Blood Test Type">
                          <select className="select" name="bloodtest" id="bloodtest" onChange={handleBlood}>
                            <Options items={bloodTestOptions} placeholder="-- Select Blood Test --" />
                          </select>
                        </SubPanel>
                      )}
                    </div>

                    <div>
                      <label className="label">Treatment / Prescription</label>
                      <textarea
                        className="textarea"
                        onChange={handleTreatment}
                        placeholder="Medications and instructions..."
                        name="treatment"
                        id="treatment"
                        rows={3}
                      />
                    </div>

                    <label className="check-item">
                      <input onChange={handleFollow} name="follow" id="follow" type="checkbox" value="on" />
                      <span><b>Follow up</b></span>
                    </label>
                  </div>

                  <button className="btn btn-primary" onClick={() => handleNext(activeSection)}>
                    Next: Billing <ArrowRight size={20} />
                  </button>
                </div>
              )}

              {activeSection === 'billing' && (
                <div className="card">
                  <h3 className="card-title">Billing Section</h3>

                  <div className="grid-2">
                    <div>
                      <label className="label">Bill Status *</label>
                      <select className="select" name="payment" id="payment" onChange={handlePayment}>
                        <option value=" "></option>
                        <option value="Paid">Paid</option>
                        <option value="Not Paid">Not Paid</option>
                      </select>
                    </div>
                    <div>
                      <label className="label">Amount (KES) *</label>
                      <input className="input" onChange={handlePayment} name="amount" id="amount" type="number" placeholder="0.00" />
                    </div>
                  </div>

                  <div className="form-block">
                    <label className="label">Payment Method</label>
                    <div className="grid-4 grid-4--methods">
                      {paymentMethods.map((method) => (
                        <label key={method} className="check-item check-item--bordered">
                          <input onChange={handlePayment} name="method" id="method" value={method} type="radio" />
                          <span>{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-block">
                    <label className="label">Transaction Reference</label>
                    <input className="input" type="text" onChange={handlePayment} name="code" id="code" placeholder="e.g., M-PESA Code" />
                  </div>

                  <button className="btn btn-primary" onClick={() => handleNext(activeSection)}>
                    <Save size={20} /> Submit
                  </button>
                </div>
              )}

              {activeSection === 'Today patients' && renderPatientTable(todayPatientsList, { withFollow: true, withActions: true , withActions: true })}
              {activeSection === 'Follow ups' && renderPatientTable(followList, { withFollow: true, withActions: true })}
              {activeSection === 'Pending payments' && renderPatientTable(pendingPatients, { withActions: true })}
              {activeSection === 'Total patients' && renderPatientTable(totalPatients, { withFollowStatus: true, withActions: true })}

              {activeSection === 'Charts' && (
                <div className="chart-card">
                  {renderChart('Revenue distribution in a year', revenueChartData, 'amount')}
                  {renderChart('Patients distribution in a year', patientsChartData, 'patients')}
                </div>
              )}

              {activeSection === 'reports' && (
                <div className="card">
                  <h3 className="card-title">Reports Module</h3>
                  <div className="grid-2">
                    <div>
                      <label className="label">Report Type</label>
                      <select className="select">
                        <option>Patient Medical History</option>
                        <option>Payment Balance Report</option>
                        <option>Treatment Follow-up Status</option>
                        <option>By Doctor</option>
                      </select>
                    </div>
                    <div>
                      <label className="label">Date Range</label>
                      <select className="select">
                        <option>Today</option>
                        <option>This Week</option>
                        <option>This Month</option>
                        <option>Custom</option>
                      </select>
                    </div>
                  </div>
                  <div className="actions-row">
                    <button className="btn btn-primary" onClick={() => {}}>Generate PDF</button>
                    <button className="btn btn-primary" onClick={() => {}}>Export Excel</button>
                    <button className="btn btn-primary" onClick={() => setActiveSection('Charts')}>View Chart</button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {showMedicalCard && (
        <MedicalCard
          name={cardData.name}
          patientnumber={cardData.patientnumber}
          dateofbirth={cardData.dateofbirth}
          phone={cardData.phone}
          residence={cardData.residence}
          registered={cardData.dateofregistration}
          onClose={() => setShowMedicalCard(false)}
        />
      )}

      {editRecord && (
        <EditPatientModal
          form={editForm}
          onChange={handleEditChange}
          onVitalChange={handleEditVital}
          onFollowUpChange={handleEditFollowUp}
          onToggleInvestigation={handleEditInvestigation}
          onSave={handleUpdate}
          onClose={() => setEditRecord(null)}
        />
      )}

      {deleteRecord && (
        <ConfirmDeleteModal
          record={deleteRecord}
          onConfirm={handleDelete}
          onClose={() => setDeleteRecord(null)}
        />
      )}
    </div>
  );
};

export default ElmaHealthcare;