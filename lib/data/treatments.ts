export type Treatment = {
  slug: string;
  name: string;
  shortName: string;
  seoKeyword: string;
  category: string;
  summary: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  riskFactors: string[];
  diagnosis: string[];
  approach: string[];
  diet: string[];
  faqs: { q: string; a: string }[];
};

export const treatmentVisuals: Record<string, { marathiName: string; image: string }> = {
  diabetes: { marathiName: "मधुमेह", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=75&w=900" },
  hypertension: { marathiName: "उच्च रक्तदाब", image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=75&w=900" },
  thyroid: { marathiName: "थायरॉईड विकार", image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&q=75&w=900" },
  "kidney-disorders": { marathiName: "मूत्रपिंड विकार", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=75&w=900" },
  "liver-disease": { marathiName: "यकृत विकार", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=75&w=900" },
  "joint-disorders": { marathiName: "सांधेदुखी व सांध्यांचे विकार", image: "https://images.unsplash.com/photo-1576671414121-aa2d3b15e8e1?auto=format&fit=crop&q=75&w=900" },
  "digestive-disorders": { marathiName: "पचनाचे विकार", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&q=75&w=900" },
  "skin-disorders": { marathiName: "त्वचा विकार", image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=75&w=900" },
  "respiratory-diseases": { marathiName: "श्वसन विकार", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=75&w=900" },
  "ent-disorders": { marathiName: "कान, नाक व घसा विकार", image: "https://images.unsplash.com/photo-1584516150909-c43483ee7932?auto=format&fit=crop&q=75&w=900" },
  "piles-treatment": { marathiName: "मूळव्याध", image: "https://images.unsplash.com/photo-1583912086296-be5d5d0c8f0d?auto=format&fit=crop&q=75&w=900" },
  "hair-disorders": { marathiName: "केसांचे विकार", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=75&w=900" },
  "womens-health": { marathiName: "महिला आरोग्य", image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=75&w=900" },
  "child-care": { marathiName: "बालआरोग्य", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=75&w=900" },
};

export const treatments: Treatment[] = [
  {
    slug: "diabetes",
    name: "Diabetes Care",
    shortName: "Diabetes",
    seoKeyword: "Diabetes Treatment in Karanja",
    category: "Endocrine & Metabolic",
    summary: "Ongoing management of blood sugar through personalised medication, diet, and monitoring.",
    overview:
      "Diabetes is a long-term condition where the body struggles to regulate blood sugar, either due to insufficient insulin or the body's reduced response to it. At Jadhav Multispeciality Hospital, we focus on steady, sustainable management rather than short-term fixes — helping patients understand their numbers and build habits that keep complications at bay.",
    symptoms: [
      "Frequent urination and unusual thirst",
      "Persistent fatigue or low energy",
      "Slow-healing cuts or wounds",
      "Blurred vision",
      "Unexplained weight change",
    ],
    causes: [
      "Reduced insulin production (common in Type 1)",
      "Insulin resistance linked to lifestyle and weight (common in Type 2)",
      "Genetic predisposition and family history",
      "Hormonal changes during pregnancy (gestational diabetes)",
    ],
    riskFactors: [
      "Family history of diabetes",
      "Sedentary lifestyle and excess body weight",
      "Age above 40",
      "High blood pressure or cholesterol",
    ],
    diagnosis: [
      "Fasting and postprandial blood sugar tests",
      "HbA1c test for 3-month average sugar control",
      "Urine analysis where needed",
      "Review of family and lifestyle history",
    ],
    approach: [
      "Personalised medication or insulin planning based on your test results",
      "Regular follow-up to adjust dosage as your numbers change",
      "Coordination with our pathology lab for consistent monitoring",
      "Guidance on recognising and preventing complications early",
    ],
    diet: [
      "Favour whole grains (jowar, bajra) over refined flour",
      "Space meals evenly through the day to avoid sugar spikes",
      "Include a short walk after meals where possible",
      "Limit sweetened beverages and fried snacks",
    ],
    faqs: [
      { q: "Can diabetes be fully cured?", a: "Diabetes is generally a lifelong condition that is managed rather than cured. With consistent care, most patients lead full, active lives with well-controlled blood sugar." },
      { q: "How often should I get my HbA1c checked?", a: "Typically every 3 months, though Dr. Jadhav will recommend a schedule based on how stable your readings are." },
      { q: "Is insulin necessary for everyone with diabetes?", a: "No. Many Type 2 patients manage well with oral medication, diet, and exercise. Insulin is recommended only when your specific case calls for it." },
    ],
  },
  {
    slug: "hypertension",
    name: "Hypertension Care",
    shortName: "Hypertension",
    seoKeyword: "Hypertension Treatment in Karanja",
    category: "Cardiac & Vascular",
    summary: "Careful, ongoing management of high blood pressure to protect the heart, kidneys, and brain.",
    overview:
      "Hypertension, or high blood pressure, often shows no obvious symptoms yet quietly raises the risk of heart and kidney complications over time. Our approach centres on regular monitoring and a treatment plan you can realistically sustain — not just a prescription handed over once.",
    symptoms: [
      "Often none — hypertension is frequently silent",
      "Occasional headaches or dizziness",
      "Shortness of breath on exertion",
      "Nosebleeds in more severe cases",
    ],
    causes: [
      "High salt intake and poor dietary habits",
      "Chronic stress and inadequate sleep",
      "Obesity and low physical activity",
      "Underlying kidney or hormonal conditions",
    ],
    riskFactors: [
      "Family history of high blood pressure",
      "Smoking or tobacco use",
      "High cholesterol",
      "Age and long-standing diabetes",
    ],
    diagnosis: [
      "Repeated blood pressure readings over multiple visits",
      "ECG to assess heart function",
      "Blood tests for kidney function and cholesterol",
      "Review of lifestyle and family history",
    ],
    approach: [
      "Medication tailored to your blood pressure pattern, not a fixed dose for everyone",
      "Home monitoring guidance so you can track trends between visits",
      "Coordinated care if diabetes or cholesterol are also present",
      "Clear targets so you know what 'well controlled' looks like for you",
    ],
    diet: [
      "Reduce added salt gradually rather than all at once",
      "Increase vegetables, fruit, and potassium-rich foods",
      "Limit pickles, papad, and processed snacks",
      "Moderate, regular physical activity such as walking",
    ],
    faqs: [
      { q: "Can I stop medication once my blood pressure is normal?", a: "Please don't stop without consulting Dr. Jadhav — normal readings usually mean the medication is working, not that it's no longer needed." },
      { q: "Is hypertension only a concern for older adults?", a: "No, it increasingly affects younger adults too, often linked to stress, weight, and lifestyle — regular checks are worthwhile at any age." },
    ],
  },
  {
    slug: "thyroid",
    name: "Thyroid Disorder Care",
    shortName: "Thyroid",
    seoKeyword: "Thyroid Treatment in Karanja",
    category: "Endocrine & Metabolic",
    summary: "Diagnosis and management of an underactive or overactive thyroid gland.",
    overview:
      "The thyroid gland regulates metabolism, energy, and mood — when it works too slowly (hypothyroidism) or too quickly (hyperthyroidism), the effects show up across the whole body. We diagnose the specific pattern with blood testing and manage it with medication tuned to your levels over time.",
    symptoms: [
      "Unexplained fatigue or weight change",
      "Sensitivity to cold or heat",
      "Hair thinning or dry skin",
      "Irregular heartbeat or anxiety (in overactive cases)",
      "Swelling in the neck",
    ],
    causes: [
      "Autoimmune conditions affecting the thyroid",
      "Iodine deficiency or excess",
      "Genetic predisposition",
      "Certain medications or prior thyroid surgery",
    ],
    riskFactors: [
      "Family history of thyroid disease",
      "Being female (higher prevalence)",
      "Pregnancy and postpartum period",
      "Existing autoimmune conditions",
    ],
    diagnosis: [
      "TSH, T3, and T4 blood tests",
      "Physical examination of the neck",
      "Ultrasound where a nodule is suspected",
      "Follow-up testing to track medication response",
    ],
    approach: [
      "Medication dosing adjusted through regular blood tests, not guesswork",
      "Monitoring for related conditions such as cholesterol changes",
      "Special attention during pregnancy planning where relevant",
      "Referral for further evaluation if a nodule needs specialist review",
    ],
    diet: [
      "Maintain consistent iodine intake — avoid extremes either way",
      "Include protein-rich meals to support energy levels",
      "Limit excessive soy and raw cruciferous vegetables if hypothyroid",
      "Stay consistent with medication timing relative to meals",
    ],
    faqs: [
      { q: "Will I need thyroid medication for life?", a: "Many patients do require long-term medication, but the dose is regularly reviewed and adjusted — it is not a fixed, unchanging prescription." },
      { q: "Can thyroid problems affect fertility?", a: "Untreated thyroid imbalances can affect fertility and pregnancy, which is why we recommend testing early if you're planning a family." },
    ],
  },
  {
    slug: "kidney-disorders",
    name: "Kidney Disorder Care",
    shortName: "Kidney Disorders",
    seoKeyword: "Kidney Disorder Treatment in Karanja",
    category: "Renal & Urinary",
    summary: "Evaluation and ongoing care for reduced kidney function and related conditions.",
    overview:
      "Kidney disorders range from infections and stones to longer-term reduction in kidney function. Because early kidney disease often has few symptoms, we lean on blood and urine testing to catch issues early and manage them before they progress.",
    symptoms: [
      "Swelling in the legs, ankles, or face",
      "Fatigue and reduced appetite",
      "Changes in urine frequency, colour, or foaming",
      "Persistent lower back or flank pain",
    ],
    causes: [
      "Long-standing diabetes or high blood pressure",
      "Kidney stones or recurrent infections",
      "Certain medications used over long periods",
      "Congenital or inherited kidney conditions",
    ],
    riskFactors: [
      "Uncontrolled diabetes or hypertension",
      "Family history of kidney disease",
      "Frequent, unsupervised use of painkillers",
      "Older age",
    ],
    diagnosis: [
      "Blood tests for creatinine and kidney function (eGFR)",
      "Urine analysis for protein or blood",
      "Ultrasound to check kidney structure and rule out stones",
      "Blood pressure and diabetes review, since both affect kidney health",
    ],
    approach: [
      "Treating the underlying cause — diabetes, blood pressure, infection, or stones",
      "Medication adjustments to protect remaining kidney function",
      "Referral for advanced care when a case needs nephrology specialists beyond our scope",
      "Regular monitoring to track kidney function trends over time",
    ],
    diet: [
      "Moderate salt and protein intake as advised for your specific stage",
      "Stay adequately hydrated unless advised otherwise",
      "Limit self-medication, especially over-the-counter painkillers",
      "Keep blood sugar and blood pressure within target range",
    ],
    faqs: [
      { q: "Does kidney disease always lead to dialysis?", a: "No. Many kidney conditions are manageable with medication and lifestyle changes, especially when caught early. Dialysis is only needed in advanced stages." },
      { q: "Are kidney stones a sign of kidney disease?", a: "Stones are a distinct, usually treatable condition. Recurrent stones do need evaluation to rule out an underlying cause." },
    ],
  },
  {
    slug: "liver-disease",
    name: "Liver Disease Care",
    shortName: "Liver Disease",
    seoKeyword: "Liver Disease Treatment in Karanja",
    category: "Gastro & Hepatic",
    summary: "Assessment and management of fatty liver, hepatitis, and related liver conditions.",
    overview:
      "The liver is remarkably resilient, but conditions like fatty liver, hepatitis, or long-term alcohol effects can quietly reduce its function. We assess liver health through blood tests and imaging, then build a plan around the specific cause we find.",
    symptoms: [
      "Fatigue and general weakness",
      "Loss of appetite or nausea",
      "Yellowing of skin or eyes (jaundice)",
      "Abdominal discomfort, particularly upper right side",
    ],
    causes: [
      "Fatty liver linked to diet, weight, or diabetes",
      "Viral hepatitis (A, B, C)",
      "Long-term alcohol use",
      "Certain medications affecting liver function",
    ],
    riskFactors: [
      "Obesity and Type 2 diabetes",
      "Regular alcohol consumption",
      "Untreated hepatitis infection",
      "Family history of liver conditions",
    ],
    diagnosis: [
      "Liver function blood tests (LFT)",
      "Abdominal ultrasound",
      "Hepatitis screening where indicated",
      "Review of medication and lifestyle history",
    ],
    approach: [
      "Addressing the root cause — weight, alcohol use, or viral infection",
      "Medication where needed, alongside close monitoring of liver enzymes",
      "Coordinated diabetes management when fatty liver is metabolic in origin",
      "Referral for specialist hepatology care in advanced or complex cases",
    ],
    diet: [
      "Reduce fried and heavily processed food",
      "Avoid alcohol entirely while the liver is recovering",
      "Favour high-fibre vegetables and lean protein",
      "Gradual, sustainable weight loss where relevant",
    ],
    faqs: [
      { q: "Is fatty liver dangerous?", a: "Mild fatty liver is common and often reversible with diet and weight management, but it does need monitoring so it doesn't progress further." },
      { q: "Can liver damage be reversed?", a: "Depending on the cause and stage, the liver can recover significantly — early diagnosis and consistent care make the biggest difference." },
    ],
  },
  {
    slug: "joint-disorders",
    name: "Joint Disorder Care",
    shortName: "Joint Disorders",
    seoKeyword: "Joint Pain Treatment in Karanja",
    category: "Orthopaedic & Musculoskeletal",
    summary: "Management of arthritis, joint pain, and mobility issues through medicine and physiotherapy.",
    overview:
      "Joint pain — whether from arthritis, age-related wear, or injury — affects daily movement and independence. We combine medical management with our on-site physiotherapy to address both pain and long-term mobility.",
    symptoms: [
      "Pain, stiffness, or swelling in one or more joints",
      "Reduced range of motion",
      "Stiffness that's worse in the morning",
      "A grinding or catching sensation in the joint",
    ],
    causes: [
      "Osteoarthritis from cartilage wear over time",
      "Rheumatoid or other autoimmune arthritis",
      "Past injury or overuse",
      "Obesity placing extra load on weight-bearing joints",
    ],
    riskFactors: [
      "Age and prior joint injury",
      "Excess body weight",
      "Repetitive physical strain from work",
      "Family history of arthritis",
    ],
    diagnosis: [
      "Physical examination of joint movement and swelling",
      "X-ray to assess joint space and wear",
      "Blood tests where autoimmune arthritis is suspected",
      "Functional assessment for mobility and daily impact",
    ],
    approach: [
      "Pain and inflammation management tailored to the specific joint and cause",
      "Structured physiotherapy to preserve and improve mobility",
      "Weight and activity guidance to reduce joint load",
      "Referral for orthopaedic specialist opinion when surgery may be relevant",
    ],
    diet: [
      "Anti-inflammatory foods — leafy greens, nuts, and omega-rich options",
      "Maintain a healthy weight to reduce joint strain",
      "Stay hydrated to support joint cushioning",
      "Limit excess sugar and fried food, which can worsen inflammation",
    ],
    faqs: [
      { q: "Is joint pain always arthritis?", a: "No — it can also stem from injury, overuse, or other conditions. A proper examination helps identify the exact cause before treatment." },
      { q: "Will physiotherapy help even if I'm in pain?", a: "Guided physiotherapy is usually designed around your current pain level and gradually builds strength and flexibility safely." },
    ],
  },
  {
    slug: "digestive-disorders",
    name: "Digestive Disorder Care",
    shortName: "Digestive Disorders",
    seoKeyword: "Digestive Disorder Treatment in Karanja",
    category: "Gastro & Hepatic",
    summary: "Care for acidity, IBS, ulcers, and other common digestive complaints.",
    overview:
      "From persistent acidity to irritable bowel patterns, digestive complaints are among the most common reasons patients visit us — and among the most responsive to a clear diagnosis and consistent care.",
    symptoms: [
      "Acidity, bloating, or heartburn",
      "Irregular bowel habits",
      "Abdominal cramping or discomfort",
      "Nausea or reduced appetite",
    ],
    causes: [
      "Dietary triggers and irregular eating patterns",
      "Stress and disrupted sleep",
      "Infection (including H. pylori in some ulcer cases)",
      "Underlying conditions like IBS or acid reflux disease",
    ],
    riskFactors: [
      "Highly spiced, oily, or irregular diet",
      "High stress levels",
      "Overuse of painkillers or certain medications",
      "Smoking or excess caffeine intake",
    ],
    diagnosis: [
      "Detailed symptom and dietary history",
      "Abdominal examination",
      "Blood or stool tests where infection is suspected",
      "Referral for endoscopy in persistent or severe cases",
    ],
    approach: [
      "Medication to manage acidity, infection, or bowel symptoms",
      "Dietary pattern adjustments built around your specific triggers",
      "Stress and routine guidance where it plays a clear role",
      "Escalation to specialist gastroenterology review if symptoms persist",
    ],
    diet: [
      "Eat at consistent times, avoiding long gaps",
      "Limit spicy, oily, and heavily processed food",
      "Reduce caffeine and carbonated drinks if they trigger symptoms",
      "Chew slowly and avoid lying down immediately after meals",
    ],
    faqs: [
      { q: "Is acidity a serious condition?", a: "Occasional acidity is common and manageable, but frequent or severe symptoms should be evaluated to rule out ulcers or reflux disease." },
      { q: "How is IBS different from a normal stomach upset?", a: "IBS is a longer-term pattern of bowel symptoms without a structural cause — it needs a tailored management plan rather than one-off treatment." },
    ],
  },
  {
    slug: "skin-disorders",
    name: "Skin Disorder Care",
    shortName: "Skin Disorders",
    seoKeyword: "Skin Disorder Treatment in Karanja",
    category: "Dermatology",
    summary: "Diagnosis and treatment for common skin conditions including infections and allergies.",
    overview:
      "Skin conditions — from fungal infections to allergic reactions — are uncomfortable and often visible, affecting confidence as much as comfort. We assess the specific pattern and prescribe treatment suited to your skin and climate.",
    symptoms: [
      "Persistent itching, redness, or rash",
      "Dry, flaking, or discoloured patches",
      "Recurrent fungal infections",
      "Swelling or hives after exposure to a trigger",
    ],
    causes: [
      "Fungal, bacterial, or viral infection",
      "Allergic reactions to food, medication, or environment",
      "Underlying conditions such as eczema or psoriasis",
      "Heat, humidity, and prolonged moisture exposure",
    ],
    riskFactors: [
      "Humid climate and prolonged sweating",
      "Existing allergies or sensitive skin",
      "Shared clothing or personal items in infections",
      "Family history of eczema or psoriasis",
    ],
    diagnosis: [
      "Visual and physical examination of the affected area",
      "Scraping or sample testing where infection is suspected",
      "Allergy history review",
      "Referral for specialist dermatology testing in complex cases",
    ],
    approach: [
      "Targeted medication — topical or oral — based on the exact cause",
      "Guidance on hygiene and triggers to prevent recurrence",
      "Follow-up to confirm the condition has fully cleared",
      "Escalation for chronic conditions needing longer-term dermatology care",
    ],
    diet: [
      "Identify and avoid personal food triggers where relevant",
      "Stay well hydrated to support skin healing",
      "Maintain breathable clothing in humid weather",
      "Avoid sharing towels or personal items during active infection",
    ],
    faqs: [
      { q: "Are skin infections contagious?", a: "Some fungal and bacterial skin infections can spread through contact — we'll advise specific precautions based on your diagnosis." },
      { q: "Why does my skin condition keep coming back?", a: "Recurrence is often linked to an unaddressed trigger or incomplete treatment course — finishing the full course and identifying triggers usually helps." },
    ],
  },
  {
    slug: "respiratory-diseases",
    name: "Respiratory Disease Care",
    shortName: "Respiratory Diseases",
    seoKeyword: "Respiratory Disease Treatment in Karanja",
    category: "Pulmonary & Respiratory",
    summary: "Management of asthma, bronchitis, and other breathing-related conditions.",
    overview:
      "Breathing difficulties — from asthma to chronic bronchitis — can be frightening and disruptive. Our nebulizer and oxygen facilities, combined with careful diagnosis, allow us to manage both acute episodes and long-term respiratory health.",
    symptoms: [
      "Shortness of breath or wheezing",
      "Persistent cough, dry or with phlegm",
      "Chest tightness",
      "Fatigue with mild exertion",
    ],
    causes: [
      "Asthma triggered by allergens or exertion",
      "Chronic bronchitis, often linked to smoking or pollution",
      "Respiratory infections",
      "Environmental exposure to dust or smoke",
    ],
    riskFactors: [
      "Smoking or exposure to secondhand smoke",
      "Occupational dust or chemical exposure",
      "Family history of asthma or allergies",
      "Prior respiratory infections",
    ],
    diagnosis: [
      "Physical examination and chest auscultation",
      "Digital chest X-ray where indicated",
      "Review of triggers and symptom pattern",
      "Oxygen saturation monitoring with pulse oximetry",
    ],
    approach: [
      "Inhaler or nebulizer-based treatment for acute symptom relief",
      "Long-term control medication for recurring or chronic conditions",
      "Trigger identification and avoidance planning",
      "Emergency oxygen support available on site if a severe episode occurs",
    ],
    diet: [
      "Stay well hydrated to help thin mucus",
      "Avoid known food or environmental triggers",
      "Maintain a smoke-free environment at home",
      "Moderate exercise as tolerated to support lung capacity",
    ],
    faqs: [
      { q: "Is asthma a lifelong condition?", a: "For many people, yes, but it is highly manageable with the right medication and trigger control — most patients live fully active lives." },
      { q: "When should I go to the emergency room for breathing trouble?", a: "If breathlessness is severe, sudden, or not relieved by your usual inhaler, seek emergency care immediately — our emergency department is open 24×7." },
    ],
  },
  {
    slug: "ent-disorders",
    name: "ENT Disorder Care",
    shortName: "ENT Disorders",
    seoKeyword: "ENT Treatment in Karanja",
    category: "Ear, Nose & Throat",
    summary: "Care for ear, nose, and throat conditions including infections and sinus issues.",
    overview:
      "Ear, nose, and throat conditions range from minor but bothersome infections to issues affecting hearing and breathing. We assess and treat common ENT concerns, referring to specialist ENT surgeons for procedures beyond general care.",
    symptoms: [
      "Ear pain, discharge, or reduced hearing",
      "Nasal blockage or persistent sinus pressure",
      "Sore throat or difficulty swallowing",
      "Recurrent tonsillitis or throat infections",
    ],
    causes: [
      "Bacterial or viral infection",
      "Allergic rhinitis and seasonal triggers",
      "Structural issues such as a deviated septum",
      "Frequent exposure to dust or pollution",
    ],
    riskFactors: [
      "Seasonal allergies",
      "Frequent colds or upper respiratory infections",
      "Smoking or heavy dust exposure",
      "Swimming or water exposure without ear protection",
    ],
    diagnosis: [
      "Physical examination of ear, nose, and throat",
      "Review of infection frequency and pattern",
      "Referral for audiometry or imaging where needed",
      "Allergy assessment where relevant",
    ],
    approach: [
      "Medication for infection, allergy, or inflammation",
      "Guidance on prevention for recurrent cases",
      "Referral to specialist ENT surgery for structural or persistent issues",
      "Follow-up to confirm resolution, especially in children",
    ],
    diet: [
      "Stay hydrated to keep mucus membranes healthy",
      "Warm fluids can ease throat discomfort",
      "Avoid known allergens where identified",
      "Limit exposure to smoke and strong dust environments",
    ],
    faqs: [
      { q: "When does a sore throat need medical attention?", a: "If it persists beyond a few days, is accompanied by high fever, or makes swallowing difficult, it's worth an in-person evaluation." },
      { q: "Are recurring ear infections a concern in children?", a: "Yes, frequent ear infections in children should be evaluated to rule out fluid buildup that could affect hearing." },
    ],
  },
  {
    slug: "piles-treatment",
    name: "Piles (Haemorrhoids) Treatment",
    shortName: "Piles Treatment",
    seoKeyword: "Piles Treatment in Karanja",
    category: "Gastro & Hepatic",
    summary: "Discreet, effective management of haemorrhoids through medication and lifestyle changes.",
    overview:
      "Piles, or haemorrhoids, are a common but rarely discussed condition causing discomfort during daily life. We provide a discreet, respectful consultation and a treatment plan matched to severity — medical first, with surgical referral only when truly needed.",
    symptoms: [
      "Discomfort or pain during bowel movements",
      "Bleeding, often noticed on tissue or in the toilet",
      "Itching or irritation around the anus",
      "A noticeable lump near the anal area",
    ],
    causes: [
      "Chronic constipation and straining",
      "Prolonged sitting or standing",
      "Low-fibre diet and inadequate hydration",
      "Pregnancy-related pressure changes",
    ],
    riskFactors: [
      "Sedentary lifestyle",
      "Chronic constipation or diarrhoea",
      "Pregnancy",
      "Family history of haemorrhoids",
    ],
    diagnosis: [
      "Physical examination in a private, respectful setting",
      "Symptom history including bleeding pattern and severity",
      "Assessment to rule out other causes of bleeding",
      "Grading of severity to guide treatment choice",
    ],
    approach: [
      "Medication and topical treatment for mild to moderate cases",
      "Dietary and bowel habit guidance to reduce recurrence",
      "Minor procedures where appropriate",
      "Referral for surgical evaluation only in advanced, persistent cases",
    ],
    diet: [
      "Increase fibre — vegetables, fruits, and whole grains",
      "Drink adequate water through the day",
      "Avoid prolonged straining during bowel movements",
      "Stay physically active to support regular digestion",
    ],
    faqs: [
      { q: "Is surgery always required for piles?", a: "No — most cases, especially caught early, respond well to medication and lifestyle changes. Surgery is reserved for advanced or non-responsive cases." },
      { q: "Is rectal bleeding always due to piles?", a: "Not always — any bleeding should be properly evaluated to rule out other causes, which is a standard part of our assessment." },
    ],
  },
  {
    slug: "hair-disorders",
    name: "Hair Disorder Care",
    shortName: "Hair Disorders",
    seoKeyword: "Hair Fall Treatment in Karanja",
    category: "Dermatology",
    summary: "Assessment of hair fall and scalp conditions to identify and treat underlying causes.",
    overview:
      "Hair fall and scalp conditions often have an underlying medical cause — nutritional, hormonal, or dermatological — rather than being purely cosmetic. We look for the root cause before recommending treatment.",
    symptoms: [
      "Noticeable hair thinning or increased shedding",
      "Patchy hair loss",
      "Dandruff or scalp irritation",
      "Dry or brittle hair texture",
    ],
    causes: [
      "Nutritional deficiencies (iron, protein, vitamins)",
      "Thyroid or hormonal imbalance",
      "Stress-related shedding",
      "Scalp infections or dandruff-related conditions",
    ],
    riskFactors: [
      "Family history of hair thinning",
      "Poor diet or crash dieting",
      "Underlying thyroid or hormonal conditions",
      "High stress periods",
    ],
    diagnosis: [
      "Scalp and hair examination",
      "Blood tests for iron, thyroid, and vitamin levels where indicated",
      "Review of diet, stress, and family history",
      "Referral for dermatology evaluation in persistent cases",
    ],
    approach: [
      "Addressing any nutritional or hormonal cause identified in testing",
      "Topical or oral treatment based on the specific diagnosis",
      "Scalp care guidance to reduce irritation and shedding",
      "Realistic timelines — hair recovery is gradual and needs consistency",
    ],
    diet: [
      "Include iron and protein-rich foods regularly",
      "Address any identified vitamin deficiency through diet or supplements",
      "Stay hydrated and manage stress where possible",
      "Avoid harsh chemical treatments during active hair fall",
    ],
    faqs: [
      { q: "Is hair fall always permanent?", a: "No — many causes, like nutritional deficiency or stress-related shedding, are reversible once the underlying cause is treated." },
      { q: "Should I see a doctor for dandruff?", a: "Persistent or severe dandruff can indicate an underlying scalp condition worth evaluating, especially if home care isn't helping." },
    ],
  },
  {
    slug: "womens-health",
    name: "Women's Health Care",
    shortName: "Women's Health",
    seoKeyword: "Women's Health Treatment in Karanja",
    category: "Women's Health",
    summary: "Comprehensive, respectful care for menstrual, hormonal, and general women's health concerns.",
    overview:
      "From menstrual irregularities to hormonal health and general wellness, we provide women's healthcare in a comfortable, respectful environment — with the option to see a female staff member present during examinations.",
    symptoms: [
      "Irregular or painful periods",
      "Hormonal symptoms such as fatigue or mood changes",
      "Pelvic discomfort",
      "Concerns around fertility or reproductive health",
    ],
    causes: [
      "Hormonal imbalances, including thyroid or PCOS-related",
      "Nutritional deficiencies affecting menstrual health",
      "Stress and lifestyle factors",
      "Underlying gynaecological conditions",
    ],
    riskFactors: [
      "Family history of hormonal or gynaecological conditions",
      "High stress or irregular sleep patterns",
      "Significant weight fluctuation",
      "Untreated thyroid imbalance",
    ],
    diagnosis: [
      "Detailed, private consultation and history review",
      "Blood tests including hormonal panels where needed",
      "Ultrasound referral where indicated",
      "Ongoing tracking for cycle-related concerns",
    ],
    approach: [
      "Personalised treatment for menstrual or hormonal irregularities",
      "Coordinated care where thyroid or metabolic conditions overlap",
      "Referral to specialist gynaecology care for procedures beyond general management",
      "A private, unhurried consultation setting throughout",
    ],
    diet: [
      "Iron and calcium-rich foods to support menstrual health",
      "Balanced meals to help regulate hormonal fluctuation",
      "Regular, moderate exercise",
      "Adequate sleep and stress management",
    ],
    faqs: [
      { q: "Is it normal for periods to be irregular sometimes?", a: "Occasional variation is common, but persistent irregularity is worth evaluating, since it can point to a treatable hormonal cause." },
      { q: "Can I request a private, female-supported consultation?", a: "Yes — we're happy to arrange this. Please mention your preference when booking your appointment." },
    ],
  },
  {
    slug: "child-care",
    name: "Child Care",
    shortName: "Child Care",
    seoKeyword: "Child Care in Karanja",
    category: "Family Medicine",
    summary: "Guidance and consultation for common childhood illnesses, growth concerns, and preventive care.",
    overview:
      "लहान मुलांचे आरोग्य त्यांच्या वयानुसार बदलत राहते, म्हणून प्रत्येक तक्रार शांतपणे आणि बारकाईने समजून घ्यावी लागते. ताप, खोकला, भूक कमी होणे, वारंवार संसर्ग होणे, वाढीबद्दल शंका किंवा झोपेतील बदल दिसत असतील तर वेळेत तपासणी करून घेणे उपयुक्त ठरते. येथे मुलांना घाई न करता, समजावून सल्ला दिला जातो.",
    symptoms: [
      "वारंवार ताप येणे किंवा आजारी पडणे",
      "भूक कमी होणे, वजन न वाढणे किंवा थकवा",
      "खोकला, सर्दी, उलट्या किंवा जुलाब",
      "वाढ, झोप किंवा वर्तनात बदल",
    ],
    causes: [
      "हंगामी संसर्ग आणि शाळा/घरातील संपर्क",
      "आहारातील असमतोल किंवा द्रव कमी घेणे",
      "अलर्जी, अॅनिमिया किंवा इतर वैद्यकीय कारणे",
      "झोप कमी होणे किंवा दिनचर्या विस्कळीत होणे",
    ],
    riskFactors: [
      "वारंवार संसर्ग होण्याचा इतिहास",
      "अपुरा आहार किंवा वजन कमी असणे",
      "धूळ, धूर किंवा गर्दीच्या वातावरणात राहणे",
      "तपासण्या आणि फॉलो-अपमध्ये खंड पडणे",
    ],
    diagnosis: [
      "मुलाचा इतिहास, लक्षणे आणि वाढीचे निरीक्षण",
      "गरजेनुसार रक्त तपासणी किंवा इतर साध्या चाचण्या",
      "ताप, छाती, पोट किंवा घशाची तपासणी",
      "भविष्यातील फॉलो-अपसाठी स्पष्ट नोंद",
    ],
    approach: [
      "मुलाच्या वय आणि वजनानुसार योग्य औषध योजना",
      "ताप, खोकला, जुलाब किंवा इतर तक्रारींवर सुरक्षित मार्गदर्शन",
      "वाढ, पोषण आणि झोप याबाबत कुटुंबाला सोपे सल्ले",
      "गरज असल्यास पुढील तज्ज्ञ सल्ला किंवा रुग्णालयीन काळजी",
    ],
    diet: [
      "मुलाला वयानुसार घरचे, ताजे आणि सहज पचणारे अन्न द्या",
      "पुरेसे पाणी आणि द्रव द्या, विशेषतः ताप किंवा जुलाबात",
      "जास्त गोड, पॅकेज्ड किंवा जंक फूड मर्यादित ठेवा",
      "उलट्या, ताप किंवा कमी भूक असल्यास डॉक्टरांचा सल्ला घ्या",
    ],
    faqs: [
      { q: "वारंवार ताप येणे सामान्य आहे का?", a: "लहान मुलांना संसर्ग लवकर होऊ शकतो, पण ताप वारंवार येत असेल तर कारण समजून घेण्यासाठी तपासणी करणे योग्य ठरते." },
      { q: "मुलाची भूक कमी असेल तर काय करावे?", a: "काही दिवस भूक कमी होणे तात्पुरते असू शकते, पण वजन कमी होत असेल किंवा मुलगा/मुलगी खूप अशक्त वाटत असेल तर डॉक्टरांना दाखवा." },
    ],
  },
];

export function getTreatmentBySlug(slug: string) {
  return treatments.find((t) => t.slug === slug);
}

/** Patient-facing Marathi copy used by every condition guide. English data remains for SEO. */
export function getMarathiTreatmentContent(treatment: Treatment) {
  const condition = treatmentVisuals[treatment.slug].marathiName;
  const details: Record<string, { symptoms: string[]; causes: string[] }> = {
    diabetes: { symptoms: ["वारंवार लघवी होणे किंवा खूप तहान लागणे", "थकवा, अशक्तपणा किंवा जखम उशिरा भरून येणे", "दृष्टी धूसर होणे किंवा वजनात अनपेक्षित बदल"], causes: ["शरीरात इन्सुलिन कमी तयार होणे किंवा त्याचा योग्य उपयोग न होणे", "कौटुंबिक इतिहास, वजन व जीवनशैलीचा परिणाम", "गर्भावस्थेदरम्यान होणारे रक्तातील साखरेचे बदल"] },
    hypertension: { symptoms: ["बहुतेक वेळा कोणतीही स्पष्ट लक्षणे नसतात", "कधी कधी डोकेदुखी, चक्कर किंवा दम लागणे", "रक्तदाब मोजल्यावर वारंवार जास्त रीडिंग येणे"], causes: ["जास्त मीठ, ताण किंवा अपुरी झोप", "वजन वाढणे आणि हालचालीचा अभाव", "मूत्रपिंड किंवा इतर आरोग्यस्थितीचा परिणाम"] },
    thyroid: { symptoms: ["सतत थकवा, वजनात बदल किंवा थंडी-उष्णता जास्त जाणवणे", "केस गळणे, त्वचा कोरडी होणे किंवा अस्वस्थ वाटणे", "हृदयाचे ठोके बदलणे किंवा मानेजवळ सूज जाणवणे"], causes: ["थायरॉईड ग्रंथीच्या कार्यातील बदल", "कौटुंबिक किंवा प्रतिकारशक्तीशी संबंधित कारणे", "गर्भावस्था किंवा काही औषधांमुळे होणारे बदल"] },
    "joint-disorders": { symptoms: ["सांधे दुखणे, सूज येणे किंवा कडकपणा", "चालताना, वाकताना किंवा जिना चढताना त्रास", "सकाळी हालचाल सुरू करताना वेदना जास्त जाणवणे"], causes: ["वयाबरोबर सांध्यांची झीज", "दुखापत, वजन किंवा कामाच्या पद्धतीचा परिणाम", "दाह किंवा इतर सांधेरोग"] },
    "child-care": { symptoms: ["वारंवार ताप येणे किंवा सर्दी-खोकला थांबत नाही", "भूक कमी होणे, वजन न वाढणे किंवा थकवा", "जुलाब, उलट्या किंवा झोपेची पद्धत बदलणे"], causes: ["हंगामी संसर्ग आणि संपर्कातून पसरणारे आजार", "अपुरा आहार किंवा द्रव कमी घेणे", "अॅलर्जी किंवा वाढीशी संबंधित कारणे"] },
  };
  const fallbackSymptoms = ["तक्रार वारंवार होणे किंवा दिवसेंदिवस वाढणे", "थकवा, वेदना, सूज किंवा दैनंदिन कामात अडथळा", "तपासणीमध्ये आढळणारे बदल किंवा आधीच्या आजाराचा परिणाम"];
  const fallbackCauses = ["शरीराच्या त्या भागातील कार्यातील बदल", "कौटुंबिक इतिहास, आहार किंवा जीवनशैलीचा परिणाम", "इतर आजार, औषधे किंवा वेळेवर तपासणी न होणे"];
  const specific = details[treatment.slug];
  const faqItems = treatment.slug === "child-care"
    ? [
        { q: "मुलाला सतत ताप येत असेल तर काय करावे?", a: "ताप दोन-तीन दिवसांपेक्षा जास्त टिकत असेल, वारंवार परत येत असेल किंवा मुलगा/मुलगी खूप अशक्त वाटत असेल तर प्रत्यक्ष तपासणी करून घ्या." },
        { q: "वाढ नीट होत नसेल तर काळजी घ्यावी का?", a: "होय. वजन, उंची किंवा भूक सतत अपेक्षेपेक्षा कमी असेल तर कारण शोधण्यासाठी सल्ला घ्या." },
        { q: "सर्व तक्रारींसाठी अँटिबायोटिक द्यावे का?", a: "नाही. प्रत्येक ताप किंवा खोकल्यासाठी अँटिबायोटिकची गरज नसते; योग्य कारण पाहूनच औषध ठरवले जाते." },
      ]
    : [
        { q: "ही तक्रार असल्यास मला कधी भेट घ्यावी?", a: "लक्षणे वारंवार होत असतील, वाढत असतील किंवा दैनंदिन कामावर परिणाम होत असेल तर वेळ न दवडता सल्ला घ्या." },
        { q: "फक्त घरगुती उपाय पुरेसे आहेत का?", a: "घरगुती सवयी काही वेळा मदत करू शकतात; पण योग्य निदान आणि उपचारासाठी डॉक्टरांचा सल्ला आवश्यक असतो." },
        { q: "औषधे बरी वाटल्यावर थांबवू शकतो का?", a: "नाही. औषधांमध्ये कोणताही बदल डॉक्टरांच्या सल्ल्याशिवाय करू नका." },
      ];

  const emergencyWarningSigns = treatment.slug === "child-care"
    ? ["श्वास घेण्यात अडचण, ओठ निळसर दिसणे किंवा सतत सुस्ती", "उच्च तापासोबत झटके येणे", "पाणीही न पिणे, वारंवार उलट्या किंवा सतत जुलाब"]
    : treatment.slug === "respiratory-diseases"
      ? ["तीव्र दम लागणे, बोलतानाही श्वास थांबणे", "ओठ किंवा बोटे निळसर दिसणे", "सामान्य उपचारांनीही आराम न मिळणे"]
      : treatment.slug === "hypertension"
        ? ["छातीत जडपणा, तीव्र डोकेदुखी किंवा दृष्टीत अचानक बदल", "बेशुद्ध पडणे किंवा अचानक गोंधळ", "अत्यंत जास्त रक्तदाबासह त्रास जाणवणे"]
        : undefined;

  return {
    condition,
    overview: `${treatment.name} (${condition}) ही तक्रार प्रत्येक व्यक्तीमध्ये वेगळी दिसू शकते. लक्षणे, तपासणीचे अहवाल आणि दैनंदिन सवयी समजून घेतल्यानंतरच योग्य काळजीचा मार्ग ठरवला जातो. वेळेवर सल्ला घेतल्यास त्रास नियंत्रणात ठेवणे आणि पुढील गुंतागुंत टाळणे सोपे होते.`,
    symptoms: specific?.symptoms ?? fallbackSymptoms,
    causes: specific?.causes ?? fallbackCauses,
    risks: ["कुटुंबात या तक्रारीचा इतिहास असणे", "वय, वजन, ताण किंवा हालचालीच्या सवयी", "नियमित तपासणी व फॉलो-अपमध्ये खंड पडणे"],
    diagnosis: ["तक्रारी, पूर्वीचे आजार आणि औषधांची माहिती समजून घेणे", "गरजेनुसार शारीरिक तपासणी व रक्त, मूत्र किंवा इतर चाचण्या", "अहवालांनुसार पुढील उपचार किंवा तज्ज्ञांचा सल्ला"],
    approach: ["तपासणीच्या निष्कर्षानुसार वैयक्तिक उपचार योजना", "औषधे व आवश्यक चाचण्यांचा नियमित आढावा", "आहार, हालचाल आणि रोजच्या सवयींबाबत सोपे मार्गदर्शन", "गरज पडल्यास पुढील तज्ज्ञ सेवा किंवा रुग्णालयीन सुविधांशी समन्वय"],
    diet: ["घरचे, ताजे आणि संतुलित जेवण प्राधान्याने घ्या; तुमच्या स्थितीनुसार वैयक्तिक सल्ला महत्त्वाचा आहे.", "पाणी पुरेसे प्या आणि जेवणाच्या वेळा शक्य तितक्या नियमित ठेवा.", "अतिखारट, अतिगोड, तळलेले किंवा पॅकेज्ड पदार्थ मर्यादित ठेवा.", "डॉक्टरांनी सांगितलेली औषधे स्वतःहून बंद किंवा बदलू नका."],
    faqs: faqItems,
    medicalDisclaimer: "ही माहिती केवळ सामान्य मार्गदर्शनासाठी आहे. प्रत्यक्ष तपासणीनंतरच उपचाराची दिशा ठरते.",
    emergencyWarningSigns,
  };
}
