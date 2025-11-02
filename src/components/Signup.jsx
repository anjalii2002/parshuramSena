// import React, { useState } from 'react';
// import { StateSelect, CitySelect } from 'react-country-state-city';
// import "react-country-state-city/dist/react-country-state-city.css";
// import axios from 'axios';

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     fatherName: '',
//     motherName: '',
//     dob: '',
//     age: '',
//     gender: '',
//     maritalStatus: '',
//     spouseName: '',
//     mobile: '',
//     email: '',
//     address: '',
//     country: { id: 101, name: 'India' },
//     state: '',
//     district: '',
//     city: '',
//     tehsil: '',
//     educationLevel: '',
//     educationDetails: '',
//     employmentStatus: '',
//     familyMembers: '',
//     idType: '',
//     idNumber: '',
//     referencePerson: '',
//     workArea: '',
//     otherOrg: '',
//     otherOrgName: '',
//     familyActive: '',
//     followRules: '',
//     purpose: '',
//   });

//   const [errors, setErrors] = useState({});

//   const mpDistricts = [
//     'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Bhopal',
//     'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior',
//     'Harda', 'Narmadapuram', 'Indore', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Mandla',
//     'Mandsaur', 'Morena', 'Narsinghpur', 'Neemuch', 'Niwari', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam', 'Rewa',
//     'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli',
//     'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha'
//   ];

//   /* ---------- HANDLE CHANGE (JSX - No TS) ---------- */
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // Input validations
//     if (name === 'mobile') {
//       if (!/^\d*$/.test(value) || value.length > 10) return;
//     }
//     if (name === 'familyMembers' && !/^\d*$/.test(value)) return;
//     if (name === 'age' && (Number(value) < 0 || Number(value) > 150)) return;
//     if (name === 'idNumber') {
//       if (formData.idType === 'आधार कार्ड' && (!/^\d*$/.test(value) || value.length > 12)) return;
//       if (formData.idType === 'पैन कार्ड' && (!/^[A-Z0-9]*$/.test(value) || value.length > 10)) return;
//     }

//     // Auto-calculate age from DOB
//     if (name === 'dob' && value) {
//       const birth = new Date(value);
//       const today = new Date();
//       let age = today.getFullYear() - birth.getFullYear();
//       const mDiff = today.getMonth() - birth.getMonth();
//       const dDiff = today.getDate() - birth.getDate();
//       if (mDiff < 0 || (mDiff === 0 && dDiff < 0)) age--;

//       setFormData(prev => ({ ...prev, dob: value, age: age.toString() }));
//       setErrors(prev => ({ ...prev, dob: '', age: '' }));
//       return;
//     }

//     setFormData(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   /* ---------- VALIDATE FORM ---------- */
//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.fullName) newErrors.fullName = 'पूरा नाम आवश्यक है';
//     if (!formData.fatherName) newErrors.fatherName = 'पिता का नाम आवश्यक है';
//     if (!formData.motherName) newErrors.motherName = 'माता का नाम आवश्यक है';
//     if (!formData.dob) newErrors.dob = 'जन्मतिथि आवश्यक है';
//     if (!formData.age) newErrors.age = 'आयु आवश्यक है';
//     if (!formData.gender) newErrors.gender = 'लिंग चुनें';
//     if (!formData.maritalStatus) newErrors.maritalStatus = 'वैवाहिक स्थिति चुनें';
//     if (!formData.mobile || !/^\d{10}$/.test(formData.mobile)) newErrors.mobile = '10 अंकों का मोबाइल नंबर अमान्य है';
//     if (!formData.email || !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) newErrors.email = 'ई-मेल अमान्य है';
//     if (!formData.address) newErrors.address = 'पता आवश्यक है';
//     if (!formData.state) newErrors.state = 'राज्य चुनें';
//     if (!formData.district) newErrors.district = 'जिला आवश्यक है';
//     if (!formData.city) newErrors.city = 'शहर चुनें';
//     if (!formData.tehsil) newErrors.tehsil = 'तहसील आवश्यक है';
//     if (!formData.educationLevel) newErrors.educationLevel = 'शिक्षा स्तर चुनें';
//     if (!formData.employmentStatus) newErrors.employmentStatus = 'रोजगार की स्थिति चुनें';
//     if (!formData.followRules) newErrors.followRules = 'यह चुनना आवश्यक है';
//     if (!formData.purpose) newErrors.purpose = 'उद्देश्य आवश्यक है';

//     if (formData.idType === 'आधार कार्ड' && (!formData.idNumber || !/^\d{12}$/.test(formData.idNumber))) {
//       newErrors.idNumber = 'आधार नंबर 12 अंकों का होना चाहिए';
//     }
//     if (formData.idType === 'पैन कार्ड' && (!formData.idNumber || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.idNumber))) {
//       newErrors.idNumber = 'पैन नंबर अमान्य है (उदाहरण: ABCDE1234F)';
//     }
//     return newErrors;
//   };

//   /* ---------- HANDLE SUBMIT ---------- */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const newErrors = validateForm();
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       alert('कृपया सभी आवश्यक फ़ील्ड्स को सही से भरें');
//       return;
//     }

//     const submitData = {
//       ...formData,
//       country: formData.country?.name || '',
//       state: formData.state?.name || '',
//       city: formData.city?.name || '',
//       dob: new Date(formData.dob).toISOString(),
//     };

//     try {
//       const response = await axios.post('http://localhost:5000/api/signup', submitData);
//       console.log('Form submitted:', response.data);
//       alert('Form submitted successfully!');

//       // Reset form
//       setFormData({
//         fullName: '', fatherName: '', motherName: '', dob: '', age: '', gender: '', maritalStatus: '',
//         spouseName: '', mobile: '', email: '', address: '',
//         country: { id: 101, name: 'India' }, state: '', district: '', city: '', tehsil: '',
//         educationLevel: '', educationDetails: '', employmentStatus: '', familyMembers: '',
//         idType: '', idNumber: '', referencePerson: '', workArea: '',
//         otherOrg: '', otherOrgName: '', familyActive: '', followRules: '', purpose: '',
//       });
//       setErrors({});
//     } catch (error) {
//       console.error('Error:', error.response?.data || error.message);
//       alert('Submission failed. Please try again.');
//     }
//   };

//   const isMP = formData.state?.name === 'Madhya Pradesh';

//   /* ---------- STYLES ---------- */
//   const s = {
//     container: { maxWidth: '1100px', margin: '30px auto', padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', fontFamily: "'Inter', sans-serif" },
//     header: { textAlign: 'center', marginTop: '50px', marginBottom: '36px', paddingBottom: '18px', borderBottom: '2px solid #e5e7eb', background: 'linear-gradient(135deg, #8b0000 0%, #b22222 50%, #dc2626 100%)', borderRadius: '8px 8px 0 0' },
//     h1: { fontSize: '2rem', fontWeight: 700, color: '#fff', margin: 0 },
//     p: { fontSize: '1rem', color: '#fff', margin: '8px 0 0' },
//     section: { marginBottom: '32px', background: '#fafafa', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
//     secTitle: { fontSize: '1.5rem', color: '#1f2937', marginBottom: '20px', fontWeight: 600, borderBottom: '1px solid #e5e7eb', paddingBottom: '8px' },
//     grid: { display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' },
//     formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
//     label: { fontWeight: 500, color: '#374151', fontSize: '0.95rem' },
//     input: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', transition: 'all .2s' },
//     inputFocus: { borderColor: '#3b82f6', boxShadow: '0 0 0 2px rgba(59,130,246,0.2)' },
//     inputError: { borderColor: '#ef4444' },
//     select: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', background: '#fff', cursor: 'pointer', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%236b7280' width='20px'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' },
//     radioGroup: { display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '4px' },
//     radioLabel: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', cursor: 'pointer' },
//     radioInput: { transform: 'scale(1.15)', accentColor: '#3b82f6' },
//     error: { color: '#ef4444', fontSize: '0.8rem', marginTop: '4px' },
//     btn: { marginTop: '32px', padding: '12px 24px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'all .2s', width: '100%' },
//     btnHover: { background: '#2563eb', transform: 'translateY(-1px)', boxShadow: '0 4px 12px rgba(59,130,246,0.3)' },
//     disabledInput: { background: '#e5e7eb', cursor: 'not-allowed' },
//     flexRow: { display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'end' },
//   };

//   return (
//     <div style={s.container}>
//       <div style={s.header}>
//         <h1 style={s.h1}>परशुराम सेना मध्य प्रदेश – सदस्यता आवेदन पत्र</h1>
//         <p style={s.p}>(केवल ब्राह्मण समाज हेतु)</p>
//       </div>

//       <form onSubmit={handleSubmit}>
//         {/* व्यक्तिगत विवरण */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>व्यक्तिगत विवरण</h2>
//           <div style={s.grid}>
//             <div style={s.formGroup}>
//               <label style={s.label}>1. पूरा नाम (आवेदक)</label>
//               <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} style={{ ...s.input, ...(errors.fullName && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.fullName && <div style={s.error}>{errors.fullName}</div>}
//             </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>2. पिता का नाम</label>
//               <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} style={{ ...s.input, ...(errors.fatherName && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.fatherName && <div style={s.error}>{errors.fatherName}</div>}
//             </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>3. माता का नाम</label>
//               <input type="text" name="motherName" value={formData.motherName} onChange={handleChange} style={{ ...s.input, ...(errors.motherName && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.motherName && <div style={s.error}>{errors.motherName}</div>}
//             </div>

//            <div style={s.formGroup}>
//   <label style={s.label}>4. जन्मतिथि / आयु</label>
//   <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
//     {/* DOB - बचा हुआ स्पेस लेगा */}
//     <input
//       type="date"
//       name="dob"
//       value={formData.dob}
//       onChange={handleChange}
//       style={{
//         ...s.input,
//         flex: 1,
//         minWidth: 0,
//         ...(errors.dob && s.inputError)
//       }}
//       onFocus={e => Object.assign(e.target.style, s.inputFocus)}
//       onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })}
//     />

//     {/* Age - छोटा फिक्स्ड साइज़ */}
//     <input
//       type="text"
//       name="age"
//       placeholder="आयु"
//       value={formData.age}
//       readOnly
//       style={{
//         ...s.input,
//         width: '80px',
//         textAlign: 'center',
//         ...(errors.age && s.inputError)
//       }}
//     />
//   </div>
//   {(errors.dob || errors.age) && <div style={s.error}>{errors.dob || errors.age}</div>}
// </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>5. लिंग</label>
//               <div style={s.radioGroup}>
//                 {['पुरुष', 'महिला', 'अन्य'].map(o => (
//                   <label key={o} style={s.radioLabel}>
//                     <input type="radio" name="gender" value={o} checked={formData.gender === o} onChange={handleChange} style={s.radioInput} />
//                     {o}
//                   </label>
//                 ))}
//               </div>
//               {errors.gender && <div style={s.error}>{errors.gender}</div>}
//             </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>6. वैवाहिक स्थिति</label>
//               <div style={s.radioGroup}>
//                 {['विवाहित', 'अविवाहित'].map(o => (
//                   <label key={o} style={s.radioLabel}>
//                     <input type="radio" name="maritalStatus" value={o} checked={formData.maritalStatus === o} onChange={handleChange} style={s.radioInput} />
//                     {o}
//                   </label>
//                 ))}
//               </div>
//               {errors.maritalStatus && <div style={s.error}>{errors.maritalStatus}</div>}
//             </div>

//             {formData.maritalStatus === 'विवाहित' && (
//               <div style={s.formGroup}>
//                 <label style={s.label}>7. पति/पत्नी का नाम</label>
//                 <input type="text" name="spouseName" value={formData.spouseName} onChange={handleChange} style={s.input} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               </div>
//             )}

//             <div style={s.formGroup}>
//               <label style={s.label}>8. मोबाइल नंबर</label>
//               <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} style={{ ...s.input, ...(errors.mobile && s.inputError) }} maxLength={10} placeholder="10 अंकों का नंबर" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.mobile && <div style={s.error}>{errors.mobile}</div>}
//             </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>9. ई-मेल</label>
//               <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ ...s.input, ...(errors.email && s.inputError) }} placeholder="example@domain.com" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.email && <div style={s.error}>{errors.email}</div>}
//             </div>
//           </div>
//         </div>

//         {/* पता विवरण */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>पता विवरण</h2>
//           <div style={s.grid}>
//             <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
//               <label style={s.label}>पता</label>
//               <input type="text" name="address" value={formData.address} onChange={handleChange} style={{ ...s.input, ...(errors.address && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.address && <div style={s.error}>{errors.address}</div>}
//             </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>देश</label>
//               <input type="text" value={formData.country.name} readOnly disabled style={{ ...s.input, ...s.disabledInput }} />
//             </div>

//             <div style={s.formGroup}>
//               <label style={s.label}>राज्य</label>
//               <StateSelect countryid={formData.country?.id || 0} placeHolder="चुनें" onChange={st => { setFormData(p => ({ ...p, state: st, city: '', district: '' })); setErrors(p => ({ ...p, state: '' })); }} value={formData.state} style={{ ...s.select, ...(errors.state && s.inputError) }} />
//               {errors.state && <div style={s.error}>{errors.state}</div>}
//             </div>
//    <div style={s.formGroup}>
//               <label style={s.label}>शहर</label>
//               <CitySelect countryid={formData.country?.id || 0} stateid={formData.state?.id || 0} placeHolder="चुनें" onChange={city => { setFormData(p => ({ ...p, city })); setErrors(p => ({ ...p, city: '' })); }} value={formData.city} style={{ ...s.select, ...(errors.city && s.inputError) }} />
//               {errors.city && <div style={s.error}>{errors.city}</div>}
//             </div>
//             <div style={s.formGroup}>
//               <label style={s.label}>जिला</label>
//               {isMP ? (
//                 <select name="district" value={formData.district} onChange={handleChange} style={{ ...s.select, ...(errors.district && s.inputError) }}>
//                   <option value="">चुनें</option>
//                   {mpDistricts.map(d => <option key={d} value={d}>{d}</option>)}
//                 </select>
//               ) : (
//                 <input type="text" name="district" value={formData.district} onChange={handleChange} style={{ ...s.input, ...(errors.district && s.inputError) }} placeholder="जिला का नाम" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               )}
//               {errors.district && <div style={s.error}>{errors.district}</div>}
//             </div>

         

//             <div style={s.formGroup}>
//               <label style={s.label}>तहसील</label>
//               <input type="text" name="tehsil" value={formData.tehsil} onChange={handleChange} style={{ ...s.input, ...(errors.tehsil && s.inputError) }} placeholder="तहसील का नाम" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.tehsil && <div style={s.error}>{errors.tehsil}</div>}
//             </div>
//           </div>
//         </div>

//         {/* शैक्षणिक विवरण */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>शैक्षणिक विवरण</h2>
//           <div style={s.grid}>
//             <div style={s.formGroup}>
//               <label style={s.label}>शिक्षा स्तर</label>
//               <select name="educationLevel" value={formData.educationLevel} onChange={handleChange} style={{ ...s.select, ...(errors.educationLevel && s.inputError) }}>
//                 <option value="">चुनें</option>
//                 <option>हाईस्कूल</option><option>हायर सेकेंडरी</option><option>स्नातक</option><option>स्नातकोत्तर / अन्य</option>
//               </select>
//               {errors.educationLevel && <div style={s.error}>{errors.educationLevel}</div>}
//             </div>
//             <div style={s.formGroup}>
//               <label style={s.label}>शैक्षणिक विवरण (विषय/संस्था/वर्ष)</label>
//               <input type="text" name="educationDetails" value={formData.educationDetails} onChange={handleChange} style={s.input} placeholder="उदाहरण: विज्ञान, XYZ कॉलेज, 2020" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//             </div>
//           </div>
//         </div>

//         {/* व्यावसायिक विवरण (flex) */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>व्यावसायिक विवरण</h2>
//           <div style={s.flexRow}>
//             <div style={{ flex: 1, minWidth: '260px' }}>
//               <label style={s.label}>रोजगार की स्थिति</label>
//               <div style={s.radioGroup}>
//                 {['सरकारी', 'निजी', 'स्वरोजगार', 'बेरोजगार'].map(o => (
//                   <label key={o} style={s.radioLabel}>
//                     <input type="radio" name="employmentStatus" value={o} checked={formData.employmentStatus === o} onChange={handleChange} style={s.radioInput} />
//                     {o}
//                   </label>
//                 ))}
//               </div>
//               {errors.employmentStatus && <div style={s.error}>{errors.employmentStatus}</div>}
//             </div>
//             <div style={{ flex: 1, minWidth: '260px' }}>
//               <label style={s.label}>घर में सदस्यों की संख्या</label>
//               <input type="number" name="familyMembers" value={formData.familyMembers} onChange={handleChange} style={s.input} min="0" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//             </div>
//           </div>
//         </div>

//         {/* पहचान पत्र */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>पहचान पत्र विवरण</h2>
//           <div style={s.grid}>
//             <div style={s.formGroup}>
//               <label style={s.label}>पहचान पत्र का प्रकार</label>
//               <select name="idType" value={formData.idType} onChange={handleChange} style={{ ...s.select, ...(errors.idType && s.inputError) }}>
//                 <option value="">चुनें</option>
//                 <option>आधार कार्ड</option>
//                 <option>पैन कार्ड</option>
//               </select>
//               {errors.idType && <div style={s.error}>{errors.idType}</div>}
//             </div>
//             <div style={s.formGroup}>
//               <label style={s.label}>पहचान पत्र नंबर</label>
//               <input type="text" name="idNumber" value={formData.idNumber} onChange={handleChange} style={{ ...s.input, ...(errors.idNumber && s.inputError) }} placeholder={formData.idType === 'आधार कार्ड' ? '12 अंकों का आधार नंबर' : formData.idType === 'पैन कार्ड' ? 'उदाहरण: ABCDE1234F' : 'पहचान पत्र नंबर'} maxLength={formData.idType === 'आधार कार्ड' ? 12 : formData.idType === 'पैन कार्ड' ? 10 : undefined} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.idNumber && <div style={s.error}>{errors.idNumber}</div>}
//             </div>
//           </div>
//         </div>

//         {/* अन्य विवरण */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>अन्य विवरण</h2>
//           <div style={s.grid}>
//             <div style={s.formGroup}>
//               <label style={s.label}>संदर्भ व्यक्ति</label>
//               <input type="text" name="referencePerson" value={formData.referencePerson} onChange={handleChange} style={s.input} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//             </div>
//             <div style={s.formGroup}>
//               <label style={s.label}>कार्य क्षेत्र</label>
//               <select name="workArea" value={formData.workArea} onChange={handleChange} style={s.select}>
//                 <option value="">चुनें</option>
//                 <option>सेवा</option><option>व्यवसाय</option><option>कृषि</option><option>कर्मकांड</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* सामाजिक एवं संगठनात्मक */}
//         <div style={s.section}>
//           <h2 style={s.secTitle}>सामाजिक एवं संगठनात्मक विवरण</h2>
//           <div style={s.grid}>
//             <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
//               <label style={s.label}>1. क्या आप किसी अन्य सामाजिक/धार्मिक संगठन से जुड़े हैं?</label>
//               <div style={s.radioGroup}>
//                 {['हाँ', 'नहीं'].map(o => (
//                   <label key={o} style={s.radioLabel}>
//                     <input type="radio" name="otherOrg" value={o} checked={formData.otherOrg === o} onChange={handleChange} style={s.radioInput} />
//                     {o}
//                   </label>
//                 ))}
//               </div>
//               {formData.otherOrg === 'हाँ' && (
//                 <div style={{ marginTop: '12px' }}>
//                   <label style={s.label}>नाम लिखें</label>
//                   <input type="text" name="otherOrgName" value={formData.otherOrgName} onChange={handleChange} style={s.input} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//                 </div>
//               )}
//             </div>

//             <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
//               <label style={s.label}>2. क्या आपके परिवार में कोई सामाजिक कार्य में सक्रिय है?</label>
//               <div style={s.radioGroup}>
//                 {['हाँ', 'नहीं'].map(o => (
//                   <label key={o} style={s.radioLabel}>
//                     <input type="radio" name="familyActive" value={o} checked={formData.familyActive === o} onChange={handleChange} style={s.radioInput} />
//                     {o}
//                   </label>
//                 ))}
//               </div>
//             </div>

//             <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
//               <label style={s.label}>3. क्या आप परशुराम सेना मध्य प्रदेश के नियम एवं संविधान का पालन करेंगे?</label>
//               <div style={s.radioGroup}>
//                 {['हाँ', 'नहीं'].map(o => (
//                   <label key={o} style={s.radioLabel}>
//                     <input type="radio" name="followRules" value={o} checked={formData.followRules === o} onChange={handleChange} style={s.radioInput} required />
//                     {o}
//                   </label>
//                 ))}
//               </div>
//               {errors.followRules && <div style={s.error}>{errors.followRules}</div>}
//             </div>

//             <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
//               <label style={s.label}>4. संगठन में जुड़ने का उद्देश्य</label>
//               <input type="text" name="purpose" value={formData.purpose} onChange={handleChange} style={{ ...s.input, ...(errors.purpose && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
//               {errors.purpose && <div style={s.error}>{errors.purpose}</div>}
//             </div>
//           </div>
//         </div>

//         <button type="submit" style={s.btn} onMouseOver={e => Object.assign(e.currentTarget.style, s.btnHover)} onMouseOut={e => Object.assign(e.currentTarget.style, { background: '#3b82f6', transform: 'none', boxShadow: 'none' })}>
//           सबमिट करें
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Signup;


import React, { useState } from 'react';
import { StateSelect, CitySelect } from 'react-country-state-city';
import "react-country-state-city/dist/react-country-state-city.css";
import axios from 'axios';
import Swal from 'sweetalert2';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    motherName: '',
    dob: '',
    age: '',
    gender: '',
    maritalStatus: '',
    spouseName: '',
    mobile: '',
    email: '',
    address: '',
    country: { id: 101, name: 'India' },
    state: '',
    district: '',
    city: '',
    tehsil: '',
    educationLevel: '',
    educationDetails: '',
    employmentStatus: '',
    familyMembers: '',
    idType: '',
    idNumber: '',
    referencePerson: '',
    workArea: '',
    otherOrg: '',
    otherOrgName: '',
    familyActive: '',
    followRules: '',
    purpose: '',
  });

  const [errors, setErrors] = useState({});

  const mpDistricts = [
    'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind', 'Bhopal',
    'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori', 'Guna', 'Gwalior',
    'Harda', 'Narmadapuram', 'Indore', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone', 'Mandla',
    'Mandsaur', 'Morena', 'Narsinghpur', 'Neemuch', 'Niwari', 'Panna', 'Raisen', 'Rajgarh', 'Ratlam', 'Rewa',
    'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri', 'Sidhi', 'Singrauli',
    'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha'
  ];

  /* ---------- HANDLE CHANGE ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Input validations
    if (name === 'mobile') {
      if (!/^\d*$/.test(value) || value.length > 10) return;
    }
    if (name === 'familyMembers' && !/^\d*$/.test(value)) return;
    if (name === 'age' && (Number(value) < 0 || Number(value) > 150)) return;
    if (name === 'idNumber') {
      if (formData.idType === 'आधार कार्ड' && (!/^\d*$/.test(value) || value.length > 12)) return;
      if (formData.idType === 'पैन कार्ड' && (!/^[A-Z0-9]*$/.test(value) || value.length > 10)) return;
    }

    // Auto-calculate age from DOB
    if (name === 'dob' && value) {
      const birth = new Date(value);
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();
      const mDiff = today.getMonth() - birth.getMonth();
      const dDiff = today.getDate() - birth.getDate();
      if (mDiff < 0 || (mDiff === 0 && dDiff < 0)) age--;

      setFormData(prev => ({ ...prev, dob: value, age: age.toString() }));
      setErrors(prev => ({ ...prev, dob: '', age: '' }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  /* ---------- VALIDATE FORM ---------- */
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'पूरा नाम आवश्यक है';
    if (!formData.fatherName) newErrors.fatherName = 'पिता का नाम आवश्यक है';
    if (!formData.motherName) newErrors.motherName = 'माता का नाम आवश्यक है';
    if (!formData.dob) newErrors.dob = 'जन्मतिथि आवश्यक है';
    if (!formData.age) newErrors.age = 'आयु आवश्यक है';
    if (!formData.gender) newErrors.gender = 'लिंग चुनें';
    if (!formData.maritalStatus) newErrors.maritalStatus = 'वैवाहिक स्थिति चुनें';
    if (!formData.mobile || !/^\d{10}$/.test(formData.mobile)) newErrors.mobile = '10 अंकों का मोबाइल नंबर अमान्य है';
    if (!formData.email || !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) newErrors.email = 'ई-मेल अमान्य है';
    if (!formData.address) newErrors.address = 'पता आवश्यक है';
    if (!formData.state) newErrors.state = 'राज्य चुनें';
    if (!formData.district) newErrors.district = 'जिला आवश्यक है';
    if (!formData.city) newErrors.city = 'शहर चुनें';
    if (!formData.tehsil) newErrors.tehsil = 'तहसील आवश्यक है';
    if (!formData.educationLevel) newErrors.educationLevel = 'शिक्षा स्तर चुनें';
    if (!formData.employmentStatus) newErrors.employmentStatus = 'रोजगार की स्थिति चुनें';
    if (!formData.followRules) newErrors.followRules = 'यह चुनना आवश्यक है';
    if (!formData.purpose) newErrors.purpose = 'उद्देश्य आवश्यक है';

    if (formData.idType === 'आधार कार्ड' && (!formData.idNumber || !/^\d{12}$/.test(formData.idNumber))) {
      newErrors.idNumber = 'आधार नंबर 12 अंकों का होना चाहिए';
    }
    if (formData.idType === 'पैन कार्ड' && (!formData.idNumber || !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.idNumber))) {
      newErrors.idNumber = 'पैन नंबर अमान्य है (उदाहरण: ABCDE1234F)';
    }
    return newErrors;
  };

  /* ---------- HANDLE SUBMIT (SweetAlert2) ---------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      Swal.fire({
        icon: 'error',
        title: 'गलतियाँ मिलीं!',
        text: 'कृपया सभी आवश्यक फ़ील्ड्स को सही से भरें।',
        confirmButtonColor: '#ef4444',
      });
      return;
    }

    const submitData = {
      ...formData,
      country: formData.country?.name || '',
      state: formData.state?.name || '',
      city: formData.city?.name || '',
      dob: new Date(formData.dob).toISOString(),
    };

    try {
      // const response = await axios.post('http://localhost:5000/api/signup', submitData);
            const response = await axios.post('https://parshurambackend.onrender.com/api/signup', submitData);

      console.log('Submitted:', response.data);

      await Swal.fire({
        icon: 'success',
        title: 'धन्यवाद!',
        html: `
          <strong>परशुराम सेना मध्य प्रदेश</strong><br/>
          आपका सदस्यता आवेदन सफलतापूर्वक जमा हुआ।
        `,
        confirmButtonText: 'बढ़िया!',
        confirmButtonColor: '#dc2626',
        background: '#fff',
        backdrop: `rgba(0,0,0,0.8)`,
        timer: 4000,
        timerProgressBar: true,
      });

      // Reset form
      setFormData({
        fullName: '', fatherName: '', motherName: '', dob: '', age: '', gender: '', maritalStatus: '',
        spouseName: '', mobile: '', email: '', address: '',
        country: { id: 101, name: 'India' }, state: '', district: '', city: '', tehsil: '',
        educationLevel: '', educationDetails: '', employmentStatus: '', familyMembers: '',
        idType: '', idNumber: '', referencePerson: '', workArea: '',
        otherOrg: '', otherOrgName: '', familyActive: '', followRules: '', purpose: '',
      });
      setErrors({});

    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
      Swal.fire({
        icon: 'error',
        title: 'सबमिशन फेल!',
        text: 'कृपया फिर से कोशिश करें।',
        confirmButtonColor: '#ef4444',
      });
    }
  };

  const isMP = formData.state?.name === 'Madhya Pradesh';

  /* ---------- STYLES ---------- */
  const s = {
    container: { maxWidth: '1100px', margin: '30px auto', padding: '24px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', fontFamily: "'Inter', sans-serif" },
    header: { textAlign: 'center', marginTop: '50px', marginBottom: '36px', paddingBottom: '18px', borderBottom: '2px solid #e5e7eb', background: 'linear-gradient(135deg, #8b0000 0%, #b22222 50%, #dc2626 100%)', borderRadius: '8px 8px 0 0' },
    h1: { fontSize: '2rem', fontWeight: 700, color: '#fff', margin: 0 },
    p: { fontSize: '1rem', color: '#fff', margin: '8px 0 0' },
    section: { marginBottom: '32px', background: '#fafafa', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
    secTitle: { fontSize: '1.5rem', color: '#1f2937', marginBottom: '20px', fontWeight: 600, borderBottom: '1px solid #e5e7eb', paddingBottom: '8px' },
    grid: { display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontWeight: 500, color: '#374151', fontSize: '0.95rem' },
    input: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.95rem', transition: 'all .2s' },
    inputFocus: { borderColor: '#3b82f6', boxShadow: '0 0 0 2px rgba(59,130,246,0.2)' },
    inputError: { borderColor: '#ef4444' },
    select: { padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', background: '#fff', cursor: 'pointer', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%236b7280' width='20px'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' },
    radioGroup: { display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '4px' },
    radioLabel: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem', cursor: 'pointer' },
    radioInput: { transform: 'scale(1.15)', accentColor: '#3b82f6' },
    error: { color: '#ef4444', fontSize: '0.8rem', marginTop: '4px' },
    btn: { marginTop: '32px', padding: '12px 24px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', transition: 'all .2s', width: '100%' },
    btnHover: { background: '#2563eb', transform: 'translateY(-1px)', boxShadow: '0 4px 12px rgba(59,130,246,0.3)' },
    disabledInput: { background: '#e5e7eb', cursor: 'not-allowed' },
    flexRow: { display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'end' },
  };

  return (
    <div style={s.container}>
      <div style={s.header}>
        <h1 style={s.h1}>परशुराम सेना मध्य प्रदेश – सदस्यता आवेदन पत्र</h1>
        <p style={s.p}>(केवल ब्राह्मण समाज हेतु)</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* व्यक्तिगत विवरण */}
        <div style={s.section}>
          <h2 style={s.secTitle}>व्यक्तिगत विवरण</h2>
          <div style={s.grid}>
            <div style={s.formGroup}>
              <label style={s.label}>1. पूरा नाम (आवेदक)</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} style={{ ...s.input, ...(errors.fullName && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.fullName && <div style={s.error}>{errors.fullName}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>2. पिता का नाम</label>
              <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} style={{ ...s.input, ...(errors.fatherName && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.fatherName && <div style={s.error}>{errors.fatherName}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>3. माता का नाम</label>
              <input type="text" name="motherName" value={formData.motherName} onChange={handleChange} style={{ ...s.input, ...(errors.motherName && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.motherName && <div style={s.error}>{errors.motherName}</div>}
            </div>

            {/* DOB + छोटी आयु */}
            <div style={s.formGroup}>
              <label style={s.label}>4. जन्मतिथि / आयु</label>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  style={{
                    ...s.input,
                    flex: 1,
                    minWidth: 0,
                    ...(errors.dob && s.inputError)
                  }}
                  onFocus={e => Object.assign(e.target.style, s.inputFocus)}
                  onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })}
                />
                <input
                  type="text"
                  name="age"
                  placeholder="आयु"
                  value={formData.age}
                  readOnly
                  style={{
                    ...s.input,
                    width: '80px',
                    textAlign: 'center',
                    ...(errors.age && s.inputError)
                  }}
                />
              </div>
              {(errors.dob || errors.age) && <div style={s.error}>{errors.dob || errors.age}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>5. लिंग</label>
              <div style={s.radioGroup}>
                {['पुरुष', 'महिला', 'अन्य'].map(o => (
                  <label key={o} style={s.radioLabel}>
                    <input type="radio" name="gender" value={o} checked={formData.gender === o} onChange={handleChange} style={s.radioInput} />
                    {o}
                  </label>
                ))}
              </div>
              {errors.gender && <div style={s.error}>{errors.gender}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>6. वैवाहिक स्थिति</label>
              <div style={s.radioGroup}>
                {['विवाहित', 'अविवाहित'].map(o => (
                  <label key={o} style={s.radioLabel}>
                    <input type="radio" name="maritalStatus" value={o} checked={formData.maritalStatus === o} onChange={handleChange} style={s.radioInput} />
                    {o}
                  </label>
                ))}
              </div>
              {errors.maritalStatus && <div style={s.error}>{errors.maritalStatus}</div>}
            </div>

            {formData.maritalStatus === 'विवाहित' && (
              <div style={s.formGroup}>
                <label style={s.label}>7. पति/पत्नी का नाम</label>
                <input type="text" name="spouseName" value={formData.spouseName} onChange={handleChange} style={s.input} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              </div>
            )}

            <div style={s.formGroup}>
              <label style={s.label}>8. मोबाइल नंबर</label>
              <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} style={{ ...s.input, ...(errors.mobile && s.inputError) }} maxLength={10} placeholder="10 अंकों का नंबर" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.mobile && <div style={s.error}>{errors.mobile}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>9. ई-मेल</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} style={{ ...s.input, ...(errors.email && s.inputError) }} placeholder="example@domain.com" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.email && <div style={s.error}>{errors.email}</div>}
            </div>
          </div>
        </div>

        {/* पता विवरण */}
        <div style={s.section}>
          <h2 style={s.secTitle}>पता विवरण</h2>
          <div style={s.grid}>
            <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
              <label style={s.label}>पता</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} style={{ ...s.input, ...(errors.address && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.address && <div style={s.error}>{errors.address}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>देश</label>
              <input type="text" value={formData.country.name} readOnly disabled style={{ ...s.input, ...s.disabledInput }} />
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>राज्य</label>
              <StateSelect
                countryid={formData.country?.id || 0}
                placeHolder="चुनें"
                onChange={st => {
                  setFormData(p => ({ ...p, state: st, city: '', district: '' }));
                  setErrors(p => ({ ...p, state: '' }));
                }}
                value={formData.state}
                style={{ ...s.select, ...(errors.state && s.inputError) }}
              />
              {errors.state && <div style={s.error}>{errors.state}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>जिला</label>
              {isMP ? (
                <select name="district" value={formData.district} onChange={handleChange} style={{ ...s.select, ...(errors.district && s.inputError) }}>
                  <option value="">चुनें</option>
                  {mpDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              ) : (
                <input type="text" name="district" value={formData.district} onChange={handleChange} style={{ ...s.input, ...(errors.district && s.inputError) }} placeholder="जिला का नाम" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              )}
              {errors.district && <div style={s.error}>{errors.district}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>शहर</label>
              <CitySelect
                countryid={formData.country?.id || 0}
                stateid={formData.state?.id || 0}
                placeHolder="चुनें"
                onChange={city => {
                  setFormData(p => ({ ...p, city }));
                  setErrors(p => ({ ...p, city: '' }));
                }}
                value={formData.city}
                style={{ ...s.select, ...(errors.city && s.inputError) }}
              />
              {errors.city && <div style={s.error}>{errors.city}</div>}
            </div>

            <div style={s.formGroup}>
              <label style={s.label}>तहसील</label>
              <input type="text" name="tehsil" value={formData.tehsil} onChange={handleChange} style={{ ...s.input, ...(errors.tehsil && s.inputError) }} placeholder="तहसील का नाम" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.tehsil && <div style={s.error}>{errors.tehsil}</div>}
            </div>
          </div>
        </div>

        {/* शैक्षणिक विवरण */}
        <div style={s.section}>
          <h2 style={s.secTitle}>शैक्षणिक विवरण</h2>
          <div style={s.grid}>
            <div style={s.formGroup}>
              <label style={s.label}>शिक्षा स्तर</label>
              <select name="educationLevel" value={formData.educationLevel} onChange={handleChange} style={{ ...s.select, ...(errors.educationLevel && s.inputError) }}>
                <option value="">चुनें</option>
                <option>हाईस्कूल</option>
                <option>हायर सेकेंडरी</option>
                <option>स्नातक</option>
                <option>स्नातकोत्तर / अन्य</option>
              </select>
              {errors.educationLevel && <div style={s.error}>{errors.educationLevel}</div>}
            </div>
            <div style={s.formGroup}>
              <label style={s.label}>शैक्षणिक विवरण (विषय/संस्था/वर्ष)</label>
              <input type="text" name="educationDetails" value={formData.educationDetails} onChange={handleChange} style={s.input} placeholder="उदाहरण: विज्ञान, XYZ कॉलेज, 2020" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
            </div>
          </div>
        </div>

        {/* व्यावसायिक विवरण */}
        <div style={s.section}>
          <h2 style={s.secTitle}>व्यावसायिक विवरण</h2>
          <div style={s.flexRow}>
            <div style={{ flex: 1, minWidth: '260px' }}>
              <label style={s.label}>रोजगार की स्थिति</label>
              <div style={s.radioGroup}>
                {['सरकारी', 'निजी', 'स्वरोजगार', 'बेरोजगार'].map(o => (
                  <label key={o} style={s.radioLabel}>
                    <input type="radio" name="employmentStatus" value={o} checked={formData.employmentStatus === o} onChange={handleChange} style={s.radioInput} />
                    {o}
                  </label>
                ))}
              </div>
              {errors.employmentStatus && <div style={s.error}>{errors.employmentStatus}</div>}
            </div>
            <div style={{ flex: 1, minWidth: '260px' }}>
              <label style={s.label}>घर में सदस्यों की संख्या</label>
              <input type="number" name="familyMembers" value={formData.familyMembers} onChange={handleChange} style={s.input} min="0" onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
            </div>
          </div>
        </div>

        {/* पहचान पत्र */}
        <div style={s.section}>
          <h2 style={s.secTitle}>पहचान पत्र विवरण</h2>
          <div style={s.grid}>
            <div style={s.formGroup}>
              <label style={s.label}>पहचान पत्र का प्रकार</label>
              <select name="idType" value={formData.idType} onChange={handleChange} style={{ ...s.select, ...(errors.idType && s.inputError) }}>
                <option value="">चुनें</option>
                <option>आधार कार्ड</option>
                <option>पैन कार्ड</option>
              </select>
              {errors.idType && <div style={s.error}>{errors.idType}</div>}
            </div>
            <div style={s.formGroup}>
              <label style={s.label}>पहचान पत्र नंबर</label>
              <input
                type="text"
                name="idNumber"
                value={formData.idNumber}
                onChange={handleChange}
                style={{ ...s.input, ...(errors.idNumber && s.inputError) }}
                placeholder={formData.idType === 'आधार कार्ड' ? '12 अंकों का आधार नंबर' : formData.idType === 'पैन कार्ड' ? 'उदाहरण: ABCDE1234F' : 'पहचान पत्र नंबर'}
                maxLength={formData.idType === 'आधार कार्ड' ? 12 : formData.idType === 'पैन कार्ड' ? 10 : undefined}
                onFocus={e => Object.assign(e.target.style, s.inputFocus)}
                onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })}
              />
              {errors.idNumber && <div style={s.error}>{errors.idNumber}</div>}
            </div>
          </div>
        </div>

        {/* अन्य विवरण */}
        <div style={s.section}>
          <h2 style={s.secTitle}>अन्य विवरण</h2>
          <div style={s.grid}>
            <div style={s.formGroup}>
              <label style={s.label}>संदर्भ व्यक्ति</label>
              <input type="text" name="referencePerson" value={formData.referencePerson} onChange={handleChange} style={s.input} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
            </div>
            <div style={s.formGroup}>
              <label style={s.label}>कार्य क्षेत्र</label>
              <select name="workArea" value={formData.workArea} onChange={handleChange} style={s.select}>
                <option value="">चुनें</option>
                <option>सेवा</option>
                <option>व्यवसाय</option>
                <option>कृषि</option>
                <option>कर्मकांड</option>
              </select>
            </div>
          </div>
        </div>

        {/* सामाजिक एवं संगठनात्मक */}
        <div style={s.section}>
          <h2 style={s.secTitle}>सामाजिक एवं संगठनात्मक विवरण</h2>
          <div style={s.grid}>
            <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
              <label style={s.label}>1. क्या आप किसी अन्य सामाजिक/धार्मिक संगठन से जुड़े हैं?</label>
              <div style={s.radioGroup}>
                {['हाँ', 'नहीं'].map(o => (
                  <label key={o} style={s.radioLabel}>
                    <input type="radio" name="otherOrg" value={o} checked={formData.otherOrg === o} onChange={handleChange} style={s.radioInput} />
                    {o}
                  </label>
                ))}
              </div>
              {formData.otherOrg === 'हाँ' && (
                <div style={{ marginTop: '12px' }}>
                  <label style={s.label}>नाम लिखें</label>
                  <input type="text" name="otherOrgName" value={formData.otherOrgName} onChange={handleChange} style={s.input} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
                </div>
              )}
            </div>

            <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
              <label style={s.label}>2. क्या आपके परिवार में कोई सामाजिक कार्य में सक्रिय है?</label>
              <div style={s.radioGroup}>
                {['हाँ', 'नहीं'].map(o => (
                  <label key={o} style={s.radioLabel}>
                    <input type="radio" name="familyActive" value={o} checked={formData.familyActive === o} onChange={handleChange} style={s.radioInput} />
                    {o}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
              <label style={s.label}>3. क्या आप परशुराम सेना मध्य प्रदेश के नियम एवं संविधान का पालन करेंगे?</label>
              <div style={s.radioGroup}>
                {['हाँ', 'नहीं'].map(o => (
                  <label key={o} style={s.radioLabel}>
                    <input type="radio" name="followRules" value={o} checked={formData.followRules === o} onChange={handleChange} style={s.radioInput} required />
                    {o}
                  </label>
                ))}
              </div>
              {errors.followRules && <div style={s.error}>{errors.followRules}</div>}
            </div>

            <div style={{ ...s.formGroup, gridColumn: '1 / -1' }}>
              <label style={s.label}>4. संगठन में जुड़ने का उद्देश्य</label>
              <input type="text" name="purpose" value={formData.purpose} onChange={handleChange} style={{ ...s.input, ...(errors.purpose && s.inputError) }} onFocus={e => Object.assign(e.target.style, s.inputFocus)} onBlur={e => Object.assign(e.target.style, { borderColor: '#d1d5db', boxShadow: 'none' })} />
              {errors.purpose && <div style={s.error}>{errors.purpose}</div>}
            </div>
          </div>
        </div>

        <button
          type="submit"
          style={s.btn}
          onMouseOver={e => Object.assign(e.currentTarget.style, s.btnHover)}
          onMouseOut={e => Object.assign(e.currentTarget.style, { background: '#3b82f6', transform: 'none', boxShadow: 'none' })}
        >
          सबमिट करें
        </button>
      </form>
    </div>
  );
};

export default Signup;