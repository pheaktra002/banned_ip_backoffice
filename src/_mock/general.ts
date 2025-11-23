// ----------------------------------------------------------------------


import {ICompleteTest} from "../types/reasult-test";
import {IMedicalTestTable} from "../types/medical-test";

export const _general = [
  {value: '1', label: 'Item A', category: 'Service', qty: 1, priceRiel: 20000, priceUsd: 5, discount: 0},
  {value: '2', label: 'Item B', category: 'Medicine', qty: 5, priceRiel: 5000, priceUsd: 1.25, discount: 0},
  {value: '3', label: 'Item C', category: 'Other', qty: 2, priceRiel: 10000, priceUsd: 2.5, discount: 0},
];
export const _medicine_form = [
  {value: 'Liquid', label: 'Liquid'},
  {value: 'Tablet', label: 'Tablet'},
  {value: 'Capsules', label: 'Capsules'},
];
export const USERS = {
  "records":
    [
      {"id": 1, "fullName": "Thea Brewster", "username": "tbrewster0", "role": "Construction Foreman"},
      {"id": 2, "fullName": "Craggy Crookston", "username": "ccrookston1", "role": "Engineer"},
      {"id": 3, "fullName": "Ivette Brunnen", "username": "ibrunnen2", "role": "Construction Expeditor"},
      {"id": 4, "fullName": "Gilli Sturge", "username": "gsturge3", "role": "Construction Expeditor"},
      {"id": 5, "fullName": "Barclay Ganford", "username": "bganford4", "role": "Subcontractor"},
      {"id": 6, "fullName": "Archibaldo Cranny", "username": "acranny5", "role": "Architect"},
      {"id": 7, "fullName": "Lynn Lambart", "username": "llambart6", "role": "Construction Expeditor"},
      {"id": 8, "fullName": "Brittaney Balfour", "username": "bbalfour7", "role": "Estimator"}
    ],
  "totalRecord": 8,
  "recordsFiltered": 8
};
export const PATIENTS = {
  "records": [{"id": 1, "name": "Norbie Kullmann", "dob": "22-05-1998", "location": "Vandœuvre-lès-Nancy", "gender": "Male"},
    {"id": 2, "name": "Aluino Puttock", "dob": "23-08-2004", "location": "Sumberdadi", "gender": "Male"},
    {"id": 3, "name": "Ronalda Sponer", "dob": "16-07-2005", "location": "Bystryanka", "gender": "Female"},
    {"id": 4, "name": "Roldan Todaro", "dob": "18-10-1996", "location": "Wujingfu", "gender": "Genderqueer"},
    {"id": 5, "name": "Thornton Leddy", "dob": "30-12-1997", "location": "Palmas De Gran Canaria, Las", "gender": "Male"},
    {"id": 6, "name": "Nedda Costelow", "dob": "11-06-1997", "location": "Qingban", "gender": "Female"},
    {"id": 7, "name": "Janel Moggie", "dob": "01-11-2000", "location": "Jambean", "gender": "Non-binary"},],
  "totalRecord": 7,
  "recordsFiltered": 7
};
export const DOCTORS = {
  "records":
    [
      {
        "id": 1,
        "name": "Dr. Alice Johnson",
        "description": "Family medicine specialist with 15 years of experience. Offers comprehensive care for all ages."
      },
      {
        "id": 2,
        "name": "Dr. Ben Carter",
        "description": "Pediatrician specializing in newborn and child care. Provides vaccinations and well-child checkups."
      },
      {
        "id": 3,
        "name": "Dr. Claire Brown",
        "description": "Obstetrician-gynecologist offering prenatal care, delivery, and women's health services."
      },
      {
        "id": 4,
        "name": "Dr. David Lee",
        "description": "Internal medicine specialist focusing on adult health and chronic disease management."
      },
      {
        "id": 5,
        "name": "Dr. Emily Miller",
        "description": "Dermatologist treating skin conditions, acne, eczema, and performs cosmetic procedures."
      },
      {
        "id": 6,
        "name": "Dr. Frank Smith",
        "description": "Orthopedic surgeon specializing in joint replacements, sports injuries, and fracture care."
      },
      {
        "id": 7,
        "name": "Dr. Grace Wilson",
        "description": "Cardiologist providing diagnosis and treatment for heart conditions, including heart disease and arrhythmias."
      },
      {
        "id": 8,
        "name": "Dr. Henry Davis",
        "description": "Neurologist specializing in disorders of the brain, spinal cord, and nerves."
      },
      {
        "id": 9,
        "name": "Dr. Isabella Jones",
        "description": "Dentist offering general dentistry, teeth cleaning, fillings, and cosmetic dentistry."
      },
      {
        "id": 10,
        "name": "Dr. Jack Williams",
        "description": "Optometrist providing eye exams, glasses, contact lenses, and treatment for eye diseases."
      }
    ]
  ,
  "totalRecord": 10,
  "recordsFiltered": 10
};
export const SERVICES = {
  "records":
    [
      {
        "name": "Dental Checkup",
        "priceUsd": 50,
        "priceKh": 200000,
        "category": "Dental"
      },
      {
        "name": "General Checkup",
        "priceUsd": 80,
        "priceKh": 320000,
        "category": "General"
      },
      {
        "name": "Blood Test",
        "priceUsd": 30,
        "priceKh": 120000,
        "category": "Laboratory"
      },
      {
        "name": "X-Ray",
        "priceUsd": 60,
        "priceKh": 240000,
        "category": "Imaging"
      },
      {
        "name": "Tooth Filling",
        "priceUsd": 100,
        "priceKh": 400000,
        "category": "Dental"
      },
      {
        "name": "MRI Scan",
        "priceUsd": 200,
        "priceKh": 800000,
        "category": "Imaging"
      },
      {
        "name": "Ultrasound",
        "priceUsd": 120,
        "priceKh": 480000,
        "category": "Imaging"
      },
      {
        "name": "Eye Checkup",
        "priceUsd": 40,
        "priceKh": 160000,
        "category": "Ophthalmology"
      },
      {
        "name": "Vaccination",
        "priceUsd": 25,
        "priceKh": 100000,
        "category": "Immunization"
      },
      {
        "name": "Physical Therapy",
        "priceUsd": 70,
        "priceKh": 280000,
        "category": "Rehabilitation"
      }
    ]
  ,
  "totalRecord": 10,
  "recordsFiltered": 10
};
export const DIAGNOSIS = {
  "records":
    [
      {
        "id": 1,
        "name": "Common Cold",
        "description": "A mild viral infection that affects the nose, throat, and lungs."
      },
      {
        "id": 2,
        "name": "Influenza",
        "description": "A contagious respiratory illness caused by the influenza virus."
      },
      {
        "id": 3,
        "name": "Allergic Rhinitis",
        "description": "An inflammatory condition of the nasal passages caused by allergens."
      },
      {
        "id": 4,
        "name": "Asthma",
        "description": "A chronic respiratory condition characterized by airway inflammation and narrowing."
      },
      {
        "id": 5,
        "name": "Diabetes Mellitus",
        "description": "A metabolic disorder characterized by high blood sugar levels."
      },
      {
        "id": 6,
        "name": "Hypertension",
        "description": "A condition characterized by persistently high blood pressure."
      },
      {
        "id": 7,
        "name": "Heart Disease",
        "description": "A general term for conditions that affect the heart and blood vessels."
      },
      {
        "id": 8,
        "name": "Depression",
        "description": "A mood disorder characterized by persistent sadness and loss of interest."
      },
      {
        "id": 9,
        "name": "Anxiety Disorder",
        "description": "A mental health condition characterized by excessive worry and fear."
      },
      {
        "id": 10,
        "name": "Migraine",
        "description": "A recurrent headache disorder characterized by severe head pain."
      }
    ]
  ,
  "totalRecord": 10,
  "recordsFiltered": 10
};
export const MEDICINES = {
  "records":
    [
      {
        "id": 1,
        "name": "Panadol",
        "priceKh": 1500,
        "priceUsd": 0.37,
        "generic": ["Paracetamol"],
        "usage": "Pain relief, fever reduction",
        "description": "Common analgesic for mild to moderate pain."
      },
      {
        "id": 2,
        "name": "Amoxil",
        "priceKh": 3500,
        "priceUsd": 0.87,
        "generic": ["Amoxicillin"],
        "usage": "Bacterial infections",
        "description": "Antibiotic used to treat various bacterial infections."
      },
      {
        "id": 3,
        "name": "Glucophage",
        "priceKh": 2000,
        "priceUsd": 0.50,
        "generic": ["Metformin"],
        "usage": "Type 2 diabetes",
        "description": "Oral medication used to lower blood sugar levels."
      },
      {
        "id": 4,
        "name": "Losartan Potassium",
        "priceKh": 2500,
        "priceUsd": 0.62,
        "generic": ["Cozaar"],
        "usage": "High blood pressure",
        "description": "Antihypertensive medication for treating hypertension."
      },
      {
        "id": 5,
        "name": "Omeprazole",
        "priceKh": 1800,
        "priceUsd": 0.45,
        "generic": ["Prilosec"],
        "usage": "Acid reflux, ulcers",
        "description": "Proton pump inhibitor for reducing stomach acid."
      },
      {
        "id": 6,
        "name": "Levothyroxine Sodium",
        "priceKh": 3000,
        "priceUsd": 0.75,
        "generic": ["Synthroid"],
        "usage": "Hypothyroidism",
        "description": "Synthetic thyroid hormone for treating underactive thyroid."
      },
      {
        "id": 7,
        "name": "Ventolin Inhaler",
        "priceKh": 4500,
        "priceUsd": 1.12,
        "generic": ["Albuterol"],
        "usage": "Asthma, COPD",
        "description": "Bronchodilator for relieving asthma and COPD symptoms."
      },
      {
        "id": 8,
        "name": "Zocor",
        "priceKh": 3800,
        "priceUsd": 0.95,
        "generic": ["Simvastatin"],
        "usage": "High cholesterol",
        "description": "Statin medication for lowering cholesterol levels."
      },
      {
        "id": 9,
        "name": "Ibuprofen",
        "priceKh": 1200,
        "priceUsd": 0.30,
        "generic": ["Advil", "Motrin"],
        "usage": "Pain, inflammation, fever",
        "description": "Nonsteroidal anti-inflammatory drug (NSAID)."
      },
      {
        "id": 10,
        "name": "Vitamin D3",
        "priceKh": 800,
        "priceUsd": 0.20,
        "generic": [],
        "usage": "Vitamin D deficiency",
        "description": "Vitamin D supplement for preventing deficiency."
      }
    ]
  ,
  "totalRecord": 10,
  "recordsFiltered": 10
};
export const GENERICS = {
  "records":
    [
      {"id": 1, "name": "Paracetamol"},
      {"id": 2, "name": "Ibuprofen"},
      {"id": 3, "name": "Amoxicillin"},
      {"id": 4, "name": "Metformin"},
      {"id": 5, "name": "Atenolol"},
      {"id": 6, "name": "Levothyroxine"},
      {"id": 7, "name": "Omeprazole"},
      {"id": 8, "name": "Alprazolam"},
      {"id": 9, "name": "Simvastatin"},
      {"id": 10, "name": "Losartan"}
    ]
  ,
  "totalRecord": 10,
  "recordsFiltered": 10
};
export const GENERALS = {
  "records":
    [
      {"id": 1, "name": "The Lopa", "date": '09-Apr-2010', subject: 'Family Clinic ', doctor: 'Jack Williams'},
      {"id": 2, "name": "Pittbula", "date": '08-Jan-2015', subject: 'City Medical Center', doctor: 'Dr. Isabella Jones'},
      {"id": 3, "name": "Snoop cat", "date": '12-May-2017', subject: 'Check here if additional pages of medicine list attached', doctor: 'Dr. Henry Davis'},
      {"id": 4, "name": "One hand", "date": '18-Dec-2018', subject: 'List all tablets, patches, drops, ointments, injections', doctor: 'Dr. Henry Davis'},
      {"id": 5, "name": "Lil cat", "date": '28-Feb-2020', subject: 'Include prescription, over-the-counter, herbal, vitamin', doctor: 'Dr. Henry Davis'},
      {"id": 6, "name": "The Fat mouse", "date": '30-August-2023', subject: 'like Viagra, albuterol, nitroglycerin', doctor: 'Dr. Henry Davis'},
    ]
  ,
  "totalRecord": 6,
  "recordsFiltered": 6
};
export const HOSPITAL = {
  "records":
    [
      {"id": 1, "name": "Family Clinic", "address": "123 Main St", "phone": "123-456-7890"},
      {"id": 2, "name": "City Medical Center", "address": "456 Elm St", "phone": "987-654-3210"},
    ]
  ,
  "totalRecord": 2,
  "recordsFiltered": 2
};
export const RECEIPT = {
  "records":
    [
      {"id": 1, "date": "Jul, 03, 2023", "ref": "CMS-000122", "patient": "Router", "contact": '092 33 09 09', "gender": 'Male', "age": "53", "doctor": "Malware x1"},
      {"id": 2, "date": "Aug, 23, 2022", "ref": "CMS-000121", "patient": "Laptop", "contact": '092 33 09 09', "gender": 'Female', "age": "93", "doctor": "Malware x1"},
    ]
  ,
  "totalRecord": 2,
  "recordsFiltered": 2
};

export const LABORATORY_TEST: IMedicalTestTable[] = [
  {
    label: 'HEMATOLOGY',
    value: 'HEMATOLOGY',
    children: [
      {label: 'Hg/CBC', value: 'Hg/CBC', checked: true,id:1},
      {label: 'Vs/ESR', value: 'Vs/ESR', checked: true},
      {label: 'ABO Group + Rh', value: 'ABO Group + Rh', checked: true},
      {label: 'Reticulocyte', value: 'Reticulocyte', checked: true},
      {label: 'CD4, CD8', value: 'CD4, CD8', checked: true},
    ]
  },
  {
    label: 'HEMOSTASIS',
    value: 'HEMOSTASIS',
    children: [
      {label: 'APTT/TCA', value: 'APTT/TCA', checked: false},
      {label: 'Fibrinogen', value: 'Fibrinogen', checked: false},
      {label: 'PT.INR', value: 'PT.INR', checked: false},
    ]
  },
  {
    label: 'BIOCHEMISTRY',
    value: 'BIOCHEMISTRY',
    children: [
      {label: 'Acide Urique / Uric Acid', value: 'Acide Urique / Uric Acid'},
      {label: 'Albumin', value: 'Albumin'},
      {label: 'Bicarbonates', value: 'Bicarbonates'},
      {label: 'Bilirubin', value: 'Bilirubin'},
      {label: 'Calcium', value: 'Calcium'},
      {label: 'Creatinine', value: 'Creatinine'},
      {label: 'Fer Sérique / Iron', value: 'Fer Sérique / Iron'},
      {label: 'Glycémie / FBS', value: 'Glycémie / FBS'},
      {label: 'Globulin, Total', value: 'Globulin, Total'},
      {label: 'HbA1c', value: 'HbA1c'},
      {label: 'Magnesium', value: 'Magnesium'},
      {label: 'Phosphorus', value: 'Phosphorus'},
      {label: 'Protein, Total', value: 'Protein, Total'},
      {label: 'TIBC', value: 'TIBC'},
      {label: 'Urée Sanguine / Bun', value: 'Urée Sanguine / Bun'},
    ]
  },
  {
    label: 'ENZYMOLOGY',
    value: 'ENZYMOLOGY',
    children: [
      {label: 'Amylase', value: 'Amylase'},
      {label: 'Lipase', value: 'Lipase'},
      {label: 'CPK', value: 'CPK'},
      {label: 'GGT', value: 'GGT'},
      {label: 'LDH', value: 'LDH'},
      {label: 'PAL/ALP', value: 'PAL/ALP'},
      {label: 'Transaminases', value: 'Transaminases'},
    ]
  },
  {
    label: 'ELECTROPHORESIS',
    value: 'ELECTROPHORESIS',
    children: [
      {label: 'Electrophoresis Hemoglobin', value: 'Electrophoresis Hemoglobin'},
      {label: 'Electrophoresis Protein', value: 'Electrophoresis Protein'},
    ]
  },
  {
    label: 'ELECTROLYSES',
    value: 'ELECTROLYSES',
    children: [
      {label: 'Ionogramme', value: 'Ionogramme'},
    ]
  },
  {
    label: 'LIPID PROFILES',
    value: 'LIPID PROFILES',
    children: [
      {label: 'Total Cholesterol', value: 'Total Cholesterol'},
      {label: 'HDL-Cholesterol', value: 'HDL-Cholesterol'},
      {label: 'LDL-Cholesterol', value: 'LDL-Cholesterol'},
      {label: 'Triglycerides', value: 'Triglycerides'},
    ]
  },
  {
    label: 'SEROLOGY HIV',
    value: 'SEROLOGY HIV',
    children: [
      {label: 'HIV ½', value: 'HIV ½'},
      {label: 'HIV (Western Blot)', value: 'HIV (Western Blot)'},
      {label: 'PCR HIV (Quantitative)', value: 'PCR HIV (Quantitative)'},
    ]
  },
  {
    label: 'HEPATITIS A',
    value: 'HEPATITIS A',
    children: [
      {label: 'Anti-HAV Total', value: 'Anti-HAV Total'},
      {label: 'Anti-HAV IgM', value: 'Anti-HAV IgM'},
    ]
  },
  {
    label: 'NEW TEST',
    value: 'NEW TEST',
    children: [
      {label: 'Fibro Test / Acti Test', value: 'Fibro Test / Acti Test'},
    ]
  },
  {
    label: 'HEPATITIS B',
    value: 'HEPATITIS B',
    children: [
      {label: 'Ag HBs (Roche)', value: 'Ag HBs (Roche)'},
      {label: 'Ag HBs (Quantitative UI Roche)', value: 'Ag HBs (Quantitative UI Roche)'},
      {label: 'Anti-HBs (Quantitative)', value: 'Anti-HBs (Quantitative)'},
      {label: 'Anti-HBc Total', value: 'Anti-HBc Total'},
      {label: 'Anti-HBc IgM', value: 'Anti-HBc IgM'},
      {label: 'Ag HBe', value: 'Ag HBe'},
      {label: 'Anti-HBe', value: 'Anti-HBe'},
    ]
  },
  {
    label: 'PCR HEPATITIS B',
    value: 'PCR HEPATITIS B',
    children: [
      {label: 'HBV DNA Quantitative (Roche)', value: 'HBV DNA Quantitative (Roche)'},
      {label: 'HBV DNA Quantitative (Biorad)', value: 'HBV DNA Quantitative (Biorad)'},
      {label: 'HBV Genotype', value: 'HBV Genotype'},
      {label: 'Core promoter mutation', value: 'Core promoter mutation'},
    ]
  },
  {
    label: 'HEPATITIS C',
    value: 'HEPATITIS C',
    children: [
      {label: 'Anti-HCV', value: 'Anti-HCV'},
    ]
  },
  {
    label: 'PCR HEPATITIS C',
    value: 'PCR HEPATITIS C',
    children: [
      {label: 'HCV RNA Quantitative (Roche)', value: 'HCV RNA Quantitative (Roche)'},
      {label: 'HCV RNA Quantitative (Biorad)', value: 'HCV RNA Quantitative (Biorad)'},
      {label: 'HCV Genotype', value: 'HCV Genotype'},
    ]
  },
  {
    label: 'HEPATITIS D',
    value: 'HEPATITIS D',
    children: [
      {label: 'HDV Ag', value: 'HDV Ag'},
      {label: 'Anti-HDV Ig M', value: 'Anti-HDV Ig M'},
      {label: 'Anti-HDV Ig G', value: 'Anti-HDV Ig G'},
    ]
  },
  {
    label: 'THYROID FUNCTION',
    value: 'THYROID FUNCTION',
    children: [
      {label: 'FT3', value: 'FT3'},
      {label: 'FT4', value: 'FT4'},
      {label: 'TSH Ultra Sensitive', value: 'TSH Ultra Sensitive'},
    ]
  },
  {
    label: 'HORMONOLOGY',
    value: 'HORMONOLOGY',
    children: [
      {label: 'Aldosterone', value: 'Aldosterone'},
      {label: 'Cortisol on 8h AM', value: 'Cortisol on 8h AM'},
      {label: 'hGH', value: 'hGH'},
      {label: 'Insulin', value: 'Insulin'},
    ]
  },
  {
    label: 'FERTILITY TESTS',
    value: 'FERTILITY TESTS',
    children: [
      {label: 'βHCG', value: 'βHCG'},
      {label: 'Estradiol (E2)', value: 'Estradiol (E2)'},
      {label: 'FSH', value: 'FSH'},
      {label: 'LH', value: 'LH'},
      {label: 'Progesterone', value: 'Progesterone'},
      {label: 'Prolactine', value: 'Prolactine'},
      {label: 'Spermogramme', value: 'Spermogramme'},
      {label: 'Testosterone', value: 'Testosterone'},
    ]
  },
  {
    label: 'TUMOR MARKERS',
    value: 'TUMOR MARKERS',
    children: [
      {label: 'AFP', value: 'AFP'},
      {label: 'AFP-L3', value: 'AFP-L3'},
      {label: 'ẞ2 Microglobulin', value: 'ẞ2 Microglobulin'},
      {label: 'Calcitonin', value: 'Calcitonin'},
      {label: 'CEA', value: 'CEA'},
      {label: 'CA 12-5', value: 'CA 12-5'},
      {label: 'CA 15-3', value: 'CA 15-3'},
      {label: 'CA 19-9', value: 'CA 19-9'},
      {label: 'CA 72-4', value: 'CA 72-4'},
      {label: 'CYFRA 21-1', value: 'CYFRA 21-1'},
      {label: 'Ferritin', value: 'Ferritin'},
      {label: 'PSA Total, PSA Free', value: 'PSA Total, PSA Free'},
      {label: 'SCC', value: 'SCC'},
      {label: 'Thyroglobulin ', value: 'Thyroglobulin '},
    ]
  },
  {
    label: 'ALLERGY',
    value: 'ALLERGY',
    children: [
      {label: 'IgE', value: 'IgE'},
    ]
  },
  {
    label: 'MALARIA',
    value: 'MALARIA',
    children: [
      {label: 'Serology Malaria', value: 'Serology Malaria'},
    ]
  },
  {
    label: 'IMMUNOLOGY',
    value: 'IMMUNOLOGY',
    children: [
      {label: 'Amoebiasis', value: 'Amoebiasis'},
      {label: 'ASLO', value: 'ASLO'},
      {label: 'C-RP', value: 'C-RP'},
      {label: 'Rhumatoïd Factor', value: 'Rhumatoïd Factor'},
      {label: 'H.Pylori IgM', value: 'H.Pylori IgM'},
      {label: 'H.Pylori IgG', value: 'H.Pylori IgG'},
      {label: 'RPR or VDRL', value: 'RPR or VDRL'},
      {label: 'TPHA', value: 'TPHA'},
      {label: 'Toxocara', value: 'Toxocara'},
      {label: 'Toxoplasma IgM', value: 'Toxoplasma IgM'},
      {label: 'Toxoplasma IgG', value: 'Toxoplasma IgG'},
      {label: 'Widal Test', value: 'Widal Test'},
    ]
  },
  {
    label: 'VIRUS',
    value: 'VIRUS',
    children: [
      {label: 'CMV IgM+IgG', value: 'CMV IgM+IgG'},
      {label: 'EBV IgM+IgG', value: 'EBV IgM+IgG'},
      {label: 'JE IgM+IgG', value: 'JE IgM+IgG'},
      {label: 'Measles IgM+IgG', value: 'Measles IgM+IgG'},
      {label: 'Rubella IgM+IgG', value: 'Rubella IgM+IgG'},
    ]
  },
  {
    label: 'TUBERCULOSIS',
    value: 'TUBERCULOSIS',
    children: [
      {label: 'Sputum (Smear)', value: 'Sputum (Smear)'},
      {label: 'TB IgM+IgG (ELISA)', value: 'TB IgM+IgG (ELISA)'},
      {label: 'PCR M.TB (Qualitative)', value: 'PCR M.TB (Qualitative)'},
    ]
  },
  {
    label: 'URINE',
    value: 'URINE',
    children: [
      {label: 'Alb+Sugar+Cytology', value: 'Alb+Sugar+Cytology'},
      {label: 'Complete Tests', value: 'Complete Tests'},
      {label: 'C.trachomatis+N.gonorrhoeae', value: 'C.trachomatis+N.gonorrhoeae'},
    ]
  },
  {
    label: 'STOOL',
    value: 'STOOL',
    children: [
      {label: 'Stool Test', value: 'Stool Test'},
      {label: 'H.Pylori Ag (Stool)', value: 'H.Pylori Ag (Stool)'},
      {label: 'Stool Occult Blood', value: 'Stool Occult Blood'},
    ]
  },
  {
    label: 'MICROBIOLOGY',
    value: 'MICROBIOLOGY',
    children: [
      {label: 'Gram Stain', value: 'Gram Stain'},
      {label: 'CSF', value: 'CSF'},
      {label: 'Haemoculture', value: 'Haemoculture'},
      {label: 'Pus culture', value: 'Pus culture'},
      {label: 'Stool culture', value: 'Stool culture'},
      {label: 'Uroculture', value: 'Uroculture'},
    ]
  },
];

export const _notifications = [...Array(3)].map((_, index) => ({
  id: `213238432-234234234-${index}`,
  avatarUrl: [
    'https://i.imgur.com/XAT2ldT.png',
    "https://i.imgur.com/lBmJ8zO.jpeg",
    null,
  ][index],

  category: [
    'OPD',
    'OPD',
    'IPD',
  ][index],
  type: [
    'to_doctor',
    'to_cashier',
    'to_cashier',
  ][index],
  isUnRead: [
    true,
    true,
    false,
  ][index],
  createdAt: new Date(),
  title: [
    `<p>You have a patient from <strong>Nurse Roma</strong></p>`,
    `<p>You have a patient from <strong>Dr Rabo</strong></p>`,
    `<p>You have a patient from <strong>Dr Maro</strong></p>`,
  ][index],
  content: [
    `<p>Patient: Chan Mora, 20y, Female</p>`,
    `<p>Patient: Mo Rachan, 41y, Male</p>`,
    `<p>Patient: Ra Chanmo, 13y, Male</p>`,
  ][index],
}));

export const RESULT_SUBJECT: ICompleteTest[] = [
  {
    title: 'HEMATOLOGY',
    children: [
      {
        title: 'ERYTHROCYTE SEDIMENTATION RATE',
        children: [
          {
            title: '1 hour',
            value: '13',
            type: 'mm',
            ref: 'N: < 20'
          },
          {
            title: 'Blood Type',
            value: 'TYPE ( B ) Rhesus ( + )',
            type: '',
            ref: ''
          },
          {
            title: 'Reticulocyte Count',
            info: {
              title: '',
              tbody: [
                ['- Enf & adult', '( N: 0.5 - 2.0 )'],
                ['- Nouveanee-15J', '( N: 2.0 - 6.0 )'],
              ]
            },
            value: '1.0',
            type: '%',
            ref: 'N: 0.5 - 2',
          },
        ]
      },
      {
        title: 'CELL BLOOD COUNT',
        children: [
          {
            title: 'White blood cell',
            value: '8.3',
            type: '10³/uL',
            ref: 'Ref: 4.0 - 10'
          },
          {
            title: 'Red blood cell',
            value: '6.4',
            type: '10^6/uL',
            ref: 'N: 4.5-5.5'
          },
          {
            title: 'Haemoglobin',
            value: '15.2',
            type: 'g/dL',
            ref: 'Ref: 13 - 18',
          },
          {
            title: 'Hematocrit',
            value: '48.6',
            type: '%',
            ref: 'Ref: 40 - 54',
          },
          {
            title: 'M.C.V',
            value: '75.6',
            type: 'fL',
            ref: 'Ref: 80 - 95',
          },
          {
            title: 'M.C.H',
            value: '23.6',
            type: 'pg',
            ref: 'Ref: 27 - 32',
          },
          {
            title: 'M.C.H.C',
            value: '31.3',
            type: 'g/dL',
            ref: 'Ref: 32 - 36',
          },
          {
            title: 'Platelet count',
            value: '317',
            type: '10³/uL',
            ref: 'Ref: 150 - 400',
          },
        ]
      },
      {
        title: 'DIFFERENTIAL COUNT',
        children: [
          {
            title: 'Neutroplils',
            value: '45.3',
            type: '%',
            ref: 'Ref: 40 < 74'
          },
          {
            title: 'Eoutrophils',
            value: '4.1',
            type: '%',
            ref: 'Ref: 0.0 < 7.0'
          },
          {
            title: 'Basophils',
            value: '0.7',
            type: '%',
            ref: 'Ref: 0.0 < 1.5'
          },
          {
            title: 'Lymphocytes',
            value: '43.9',
            type: '%',
            ref: 'Ref: 20 < 50'
          },
          {
            title: 'Monocytes',
            value: '6.0',
            type: '%',
            ref: 'Ref: 0.0 < 11'
          },

        ]
      },
    ]
  },
  {
    title: 'BIOCHEMISTRY',
    children: [
      {
        title: '',
        children: [
          {
            title: 'TOTAL GLOBULIN',
            value: '3.2',
            type: 'g/dL',
            ref: 'N:2.3 - 3.5'
          },
          {
            title: 'Albumin',
            value: '5.0',
            type: 'g/dL',
            ref: 'Ref: 3.5-5.2'
          },
          {
            title: 'Total Bilirubin',
            value: '0.38',
            type: 'mg/dL',
            ref: 'Ref: 0 - 0.9',
          },
          {
            title: 'Direct Bilirubin',
            value: '0.14',
            type: 'mg/dL',
            ref: 'Ref: - 0.30',
          },
          {
            title: 'Indirect Bilirubin',
            value: '0.24',
            type: 'mg/dL',
            ref: 'Ref: 0 - 0.9',
          },
          {
            title: 'Glucose',
            value: '305',
            type: 'mg/dL',
            ref: 'Ref: 74 - 109',
          },
          {
            title: 'Total Cholesterol',
            value: '305',
            type: 'mg/dL',
            ref: 'Ref: < 200',
          },
          {
            title: 'HDL-Cholesterol',
            value: '50',
            type: 'mg/dL',
            ref: 'Ref: 45 - 65',
          },
          {
            title: 'LDL-Cholesterol',
            value: '213',
            type: 'mg/dL',
            ref: 'Ref: < 100',
          },
          {
            title: 'Magnesium',
            value: '2.2',
            type: 'mg/dL',
            ref: 'Ref: 1.6 - 2.6',
          },
          {
            title: 'Triglyceride',
            value: '312',
            type: 'mg/dL',
            ref: 'Ref: < 200',
          },
          {
            title: 'Uric Acid',
            value: '8.1',
            type: 'mg/dL',
            ref: 'Ref: 3.4 - 7',
          },
          {
            title: 'Creatinine',
            value: '0.98',
            type: 'mg/dL',
            ref: 'Ref: 0.67 - 1.17',
          },
          {
            title: 'Urea',
            value: '33',
            type: 'mg/dL',
            ref: 'Ref: 16.6 - 48.5',
          },
          {
            title: 'Calcium',
            value: '9.9',
            type: 'mg/dL',
            ref: 'Ref: 8.6 - 10',
          },
          {
            title: 'Phosphorus',
            value: '3.3',
            type: 'mg/dL',
            ref: 'Ref: 2.5 - 4.5',
          },
          {
            title: 'Total Protein',
            value: '8.2',
            type: 'mg/dL',
            ref: 'Ref: 6.6 - 8.7',
          },
          {
            title: 'Iron',
            value: '94',
            type: 'μg/dL',
            ref: 'Ref: 33 - 193',
          },
          {
            title: 'Bicarbonate ( CO2 )',
            value: '25.9',
            type: 'mmol/dL',
            ref: 'Ref: 22 - 29',
          },
        ]
      },
      {
        title: 'Glycosylated Haemoglobin (Roche)',
        children: [
          {
            title: 'Hb A1c % (DCCT/NGSP)',
            value: '5.5',
            type: '%',
            ref: 'Ref: 4.0 - 6.0'
          },
          {
            title: 'Hb A1c (acc to IFCC)',
            value: '36.8',
            type: 'mmol/mol',
            ref: 'Ref: 29 - 42',
            info: {
              title: '( Technique immuno-enzymologique )',
              thead: ['Glycemic', 'Control', 'Status', 'HbA1c (%)'],
              tbody: [
                ['Non Diabetic (Ideal)', '', '', '4.0 - 6.0'],
                ['Optimal', '', '', '6.1 - 7.0'],
                ['Suboptimal', '', '', '7.1 - 8.0'],
                ['Unacceptable', '', '', '8.1 - 14.0'],
              ]
            },
          },
        ]
      },
      {
        title: 'Total Iron Binding Capacity (TIBC)',
        children: [
          {
            title: 'Serum Iron',
            value: '94',
            type: 'μg/dl',
            ref: 'Ref: 33 - 193'
          },
          {
            title: 'UIBC',
            value: '239',
            type: 'μg/dl',
            ref: 'Ref: 135 - 345',
          },
          {
            title: 'TIBC',
            value: '333',
            type: 'μg/dl',
            ref: 'Ref: 228 - 428',
          },
        ]
      },
    ]
  },
  {
    title: 'SEROLOGY',
    children: [
      {
        title: 'SEROLOGY OF HEPATITIS B',
        children: [
          {
            title: 'HBs Ag (Hepatitis B Surface Antigen)',
            status: 'Non Reactive',
            value: '0.19',
            type: 'COI',
            ref: 'NR: < 1.0'
          },
        ]
      },
      {
        title: 'SEROLOGY OF HEPATITIS B',
        children: [
          {
            title: 'HBs Ag Quantitative ( Cobas e601 )',
            status: 'NEG <0.05',
            value: '',
            type: 'IU/mL',
            ref: 'NR: < 0.05'
          },
        ]
      },
      {
        title: 'SEROLOGY OF HEPATITIS B (Cobas e601)',
        children: [
          {
            title: 'Anti-HBe Antibody',
            status: 'Non Reactive',
            value: '1.53',
            type: 'COI',
            ref: 'NR: > 1.0'
          },
        ]
      },
      {
        title: 'SEROLOGY OF HEPATITIS B (Cobas e601)',
        children: [
          {
            title: 'Anti-HBs Antibody',
            status: 'Reactive',
            value: '97.5',
            type: 'UI/L',
            ref: 'NR: < 10'
          },
        ]
      },
      {
        title: 'SEROLOGY OF HEPATITIS B (Cobas e601)',
        children: [
          {
            title: 'Anti-HBc Antibody IgM',
            status: 'Non Reactive',
            value: '0.06',
            type: 'COI',
            ref: 'NR: < 1'
          },
        ]
      },
      {
        title: 'SEROLOGY OF HEPATITIS B (Cobas e601)',
        children: [
          {
            title: 'Anti-HBc Antibody Total',
            status: 'Reactive',
            value: '0.25',
            type: 'COI',
            ref: 'NR: < 1.0'
          },
        ]
      },
      {
        title: 'SEROLOGY OF HEPATITIS B (Cobas e601)',
        children: [
          {
            title: 'HBe Antigen',
            status: 'Non Reactive',
            value: '0.12',
            type: 'COI',
            ref: 'NR: < 1.0'
          },
        ]
      },
    ]
  },
  {
    title: 'URINE BIOCHEMISTRY',
    children: [
      {
        title: '',
        children: [
          {
            title: 'pH',
            value: '6.0',
          },
          {
            title: 'SPECIFIC GRAVITY',
            value: '1.010',
          },
          {
            title: 'PROTEIN',
            value: 'Absence',
          },
          {
            title: 'GLUCOSE',
            value: 'Absence',
          },
          {
            title: 'KETONE',
            value: 'Absence',
          },
          {
            title: 'BLOOD',
            value: 'Absence',
          },
          {
            title: 'NITRITE',
            value: 'Absence',
          },
          {
            title: 'UROBILINOGEN',
            value: 'Absence',
          },
          {
            title: 'BILIRUBIN',
            value: 'Absence',
          },
        ]
      },
      {
        title: 'URINE CYTOLOGY',
        children: []
      },
      {
        title: 'GENERAL CHARACTERISTICS',
        children: [
          {
            title: 'COLOUR',
            value: 'YELLOW',
          },
          {
            title: 'OPACITY',
            value: 'Clear',
          },
        ]
      },
      {
        title: 'CYTOLOGY',
        children: [
          {
            title: 'White blood cells',
            value: '06',
            type: '/Champ',
            ref: 'N:0 - 10',
          },
          {
            title: 'Red blood cells',
            value: '05',
            type: '/Champ',
            ref: 'N:0 - 10',

          },
          {
            title: 'Epithelial cells',
            value: 'Rare',
          },
          {
            title: 'Bladder cells',
            value: 'Absence',
          },
          {
            title: 'Renal cells',
            value: 'Absence',
          },
          {
            title: 'Casts',
            value: 'Absence',
          },
          {
            title: 'Crystals',
            value: 'Absence',
          },
          {
            title: 'Bacteria',
            value: 'Absence',
          },
          {
            title: 'Yeast cells',
            value: 'Absence',
          },
          {
            title: 'Trichomonas',
            value: 'Absence',
          },
        ]
      },
    ]
  },
]
