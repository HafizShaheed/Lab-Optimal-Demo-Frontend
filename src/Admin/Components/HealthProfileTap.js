import { useEffect, useState } from "react";
import axios from "axios";
import { getCookie } from "../../assets/helpers/Helpers";
import { useLocation, useNavigate } from "react-router-dom";

const HealthProfileTap = () => {
  const token = getCookie();
  const location = useLocation();
  const navigate = useNavigate();
  const [getBasicInfo, setGetBasicInfo] = useState({
    age: "",
    height: "",
    weight: "",
    sex: "",
    mainGoals: [],
  });

  const [getLifeStyle, setGetLifeStyle] = useState({
    smoke: "",
    diet: "",
    alcohol: "",
    unitsOfAlcohol: "",
    exercise: "",
    hoursOfSleep: "",
    underStress: "",
    standPerDay: "",
    stepsPerDay: "",
    BDM: "",
    bodyFat: "",
    lastBPcheck: "",
    lastBP: "",
    restingHeart: "",
  });

  const [userName, setUserName] = useState("");
  const [userPercentages, setUserPercentages] = useState({});
  const ProfileCompletion = (value) => {
    const barValue =
      value !== undefined && value !== null && !isNaN(value)
        ? parseInt(value, 10)
        : 0;
    return barValue;
  };

  const lifeStyleAnswer = [
    {
      question: "Do you smoke?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Used to smoke but no longer do" },
        { id: 3, option: "Passive smoker" },
        { id: 4, option: "I smoke" },
      ],
      backendKey: "smoke",
    },
    {
      question: "How would you rate your diet?",
      answers: [
        { id: 1, option: "Standard - A blend of healthy and unhealthy foods" },
        { id: 2, option: "Mostly processed - no restrcitions" },
        { id: 3, option: "Vegetarian - No meat" },
        { id: 4, option: "Vegan - No animal-based products" },
        { id: 5, option: "Other" },
      ],
      backendKey: "diet",
    },
    {
      question: "Do you drink alcohol?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Former Drinker" },
        { id: 3, option: "Occasionally" },
        { id: 4, option: "On weekends" },
        { id: 5, option: "Dr{{ ink  }}{%  %}y" },
      ],
      backendKey: "alcohol",
    },
    {
      question: "How many units of alcohol do you drink per week?",
      answers: [
        { id: 1, option: "None" },
        { id: 2, option: "2-4 standard drink" },
        { id: 3, option: "4-8 standard drink" },
        { id: 4, option: "8-10 standard drink" },
        { id: 5, option: "10+ standard drink" },
      ],
      backendKey: "unitsOfAlcohol",
    },
    {
      question: "How often do you exercise per week?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "1-2hrs" },
        { id: 3, option: "3-5hrs" },
        { id: 4, option: "6+hrs" },
      ],
      backendKey: "exercise",
    },
    {
      question: "How many hours do you sleep on average?",
      answers: [
        { id: 1, option: "6hrs" },
        { id: 2, option: "6-7hrs" },
        { id: 3, option: "7-8.5hrs" },
        { id: 4, option: "8.5-10hrs" },
        { id: 5, option: "more than 10hrs" },
      ],
      backendKey: "hoursOfSleep",
    },
    {
      question: "How often do you feel under stress?",
      answers: [
        { id: 1, option: "Rarely" },
        { id: 2, option: "Occassionally" },
        { id: 3, option: "Often" },
      ],
      backendKey: "underStress",
    },
    {
      question:
        "How long do you stand per day (How sedentary is your occupation or how long do you stay sitting during the day)?",
      answers: [
        { id: 1, option: "4-8hrs" },
        { id: 2, option: "8hrs +" },
      ],
      backendKey: "standPerDay",
    },
    {
      question: "How many steps do you take on an average per day?",
      answers: [
        { id: 1, option: "4- Sedentary - working at a desk, not walking much" },
        { id: 2, option: "Lightly active - 1.5-3k steps per day" },
        { id: 3, option: "Moderately active - 3-10k steps per day" },
        { id: 4, option: "Strenous work - More than 10k steps per day" },
      ],
      backendKey: "stepsPerDay",
    },
  ];

  const lifeStyleAnsweSecond = [
    {
      question: "When did you last check your blood pressure?",
      answers: [
        { id: 1, option: "Less than a month" },
        { id: 2, option: "Less than 3 months" },
        { id: 3, option: "Less than 6 months" },
        { id: 4, option: "A year ago" },
        { id: 5, option: "1yr +" },
      ],
      backendKey: "lastBPcheck",
    },
  ];

  const MedicalHistoryAnswerMultiSelect = [
    {
      question: "Have you been diagnosed with any of the following conditions?",
      answers: [
        { id: 1, option: "Type 1 Diabetes" },
        { id: 2, option: "Type 2 Diabetes" },
        { id: 3, option: "Prediabetes" },
        { id: 4, option: "High Cholesterol" },
        { id: 5, option: "Anemia" },
        { id: 6, option: "Autoimmune Disorder Sex" },
        { id: 7, option: "Cancer" },
        { id: 8, option: "Digestive Disorders (Chron's disease, etc.)" },
        { id: 9, option: "Arthiritis" },
        { id: 10, option: "Eating disoarders" },
        { id: 11, option: "Cardiovascular disease" },
        { id: 12, option: "High blood pressure" },
        { id: 13, option: "Always low blood pressure" },
        { id: 14, option: "None of the above" },
      ],
      backendKey: "DiagnosedDiseases",
    },
    {
      question:
        "Have any of your family members been diagnosed with any of the following conditions?",
      answers: [
        { id: 1, option: "Type 1 Diabetes" },
        { id: 2, option: "Type 2 Diabetes" },
        { id: 3, option: "Stroke" },
        { id: 4, option: "Autoimmune disorrder" },
        { id: 5, option: "Cancer" },
        { id: 6, option: "Digestive disorders" },
        { id: 7, option: "High cholesterol" },
        {
          id: 8,
          option: "Neurodegenerative disease (Alzheimer’s, Parkinson’s, etc.)",
        },
        { id: 9, option: "Cardiovascular diseases / High blood pressure" },
        { id: 10, option: "None of the above" },
      ],
      backendKey: "FamilyDiseases",
    },
    {
      question:
        "Do you think you've had any unpleasant symptoms in the nervous system?",
      answers: [
        { id: 1, option: "Increased excitability" },
        { id: 2, option: "Dowsiness" },
        { id: 3, option: "Worsening memory" },
        { id: 4, option: "Attention span issues" },
        { id: 5, option: "Insomnia" },
        { id: 6, option: "Depression" },
        { id: 7, option: "None of the above" },
      ],
      backendKey: "SymptomsNervous",
    },
    {
      question:
        "Lets talk about the hormonal system. Do you have any of these problems?",
      answers: [
        { id: 1, option: "Chronic fatigue" },
        { id: 2, option: "Excessive sweating" },
        { id: 3, option: "Increased heart rate" },
        {
          id: 4,
          option: "A decrease in weight regardless of how much you eat",
        },
        { id: 5, option: "Severe dryness of the skin" },
        { id: 6, option: "Dull, lifeless hair and hair loss" },
        { id: 7, option: "Swelling of the face, fingers, or legs" },
        {
          id: 8,
          option:
            "Excess weight gain that does not decrease even with physical activity and dieting",
        },
        { id: 9, option: "Trembling fingers or twitching muscles" },
        { id: 10, option: "Cravings for sweets" },
        { id: 11, option: "None of the above" },
      ],
      backendKey: "HormonalSymptoms",
    },
    {
      question:
        "Have you suffered from any other conditions in the past months?",
      answers: [
        { id: 1, option: "Frequent headaches" },
        { id: 2, option: "Weakness" },
        { id: 3, option: "Anxiety" },
        { id: 4, option: "Shedding hair or peeling nails" },
        { id: 5, option: "Recurrent thrush / herpes" },
        { id: 6, option: "Frequent constipation" },
        { id: 7, option: "A tendency for loose stools" },
        { id: 8, option: "Cramps" },
        { id: 9, option: "Decreased sex drive" },
        { id: 10, option: "None of the above" },
      ],
      backendKey: "SufferedConditions",
    },
    {
      question: "Do you have any allergies?",
      answers: [
        { id: 1, option: "Food" },
        { id: 2, option: "Medications" },
        { id: 3, option: "Dust mites" },
        { id: 4, option: "Animal fur" },
        { id: 5, option: "Mold and yeast" },
        { id: 6, option: "Household chemicals" },
        { id: 7, option: "Tree or plant pollen" },
        { id: 8, option: "Insect bites" },
        { id: 9, option: "Other" },
        { id: 10, option: "I have no allergies" },
      ],
      backendKey: "Allergies",
    },
    {
      question: "Which medications or supplements do you take on a regular basis?",
      answers: [
        { id: 1, option: "Vitamins and supplements" },
        { id: 2, option: "Hormones, including oral contraceptives" },
        { id: 3, option: "Antibiotics" },
        { id: 4, option: "Blood pressure normalizers" },
        { id: 5, option: "Sugar-lowering therapy" },
        { id: 6, option: "Chemotherapy" },
        { id: 7, option: "Antidepressants" },
        { id: 8, option: "Other" },
        { id: 9, option: "I don't take anything" },
      ],
      backendKey: "Medications",
    },
  ]

  const MedicalHistoryAnswer = [
    {
      question:
        "How often do you get distracted doing activities like reading a book, attending a meeting or working?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "Seldomly" },
        { id: 3, option: "Quite often" },
        { id: 4, option: "Very often" },
        { id: 5, option: "Always" },
      ],
      backendKey: "Distraction",
    },
    {
      question:
        "In the last few months, how often have you felt very nervous or anxious?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "Seldomly" },
        { id: 3, option: "Quite often" },
        { id: 4, option: "Very often" },
        { id: 5, option: "Always" },
        { id: 6, option: "Women's Health (complete if relevant)" },
      ],
      backendKey: "Anxious",
    },
    {
      question: "How would you describe your current menstrual status?",
      answers: [
        { id: 1, option: "Pre-menopause" },
        { id: 2, option: "Peri-menopause" },
        { id: 3, option: "Post-menopause" },
      ],
      backendKey: "MenstrualStatus",
    },
    {
      question: "Is your mentrual cycle typically regular?",
      answers: [
        { id: 1, option: "Yes" },
        { id: 2, option: "No" },
      ],
      backendKey: "MenstrualRegularity",
    }
  ];

  const [getMedicalHistory, setGetMedicalHistory] = useState({
    DiagnosedDiseases: "",
    FamilyDiseases: "",
    SymptomsNervous: "",
    HormonalSymptoms: "",
    SufferedConditions: "",
    Allergies: "",
    Medications: "",
    Distraction: "",
    Anxious: "",
    MenstrualStatus: "",
    LastPeriod: "",
    CycleTime: "",
  });

  const ImmunityAnswer = [
    {
      question: "Which describes you best?",
      answers: [
        { id: 1, option: "I get sick more than 10 times a year" },
        { id: 2, option: "Cold related illiness always last for a long time" },
        {
          id: 3,
          option:
            "I always have to take antibiotics after a viral illness because of possible complications",
        },
        { id: 4, option: "My throat, ears, and nose are constantly weak" },
        {
          id: 5,
          option:
            "Inflammatory diseases don't last long, but they're often bad with very high temperatures",
        },
        { id: 6, option: "I never catch colds" },
        { id: 7, option: "None of the above" },
      ],
      backendKey: "DescribesYouBestIM",
      isMultiSelect: true,
    },
    {
      question: "Do any of these apply to your lifestyle?",
      answers: [
        { id: 1, option: "Unbalanced diet" },
        { id: 2, option: "Low physical activity" },
        { id: 3, option: "Stress" },
        { id: 4, option: "Lack of sleep" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "LifeStyle",
      isMultiSelect: true,
    },
    {
      question: "Do you have any chronic immune related diseases?",
      answers: [
        { id: 1, option: "Cystic fibrosis" },
        { id: 2, option: "Bronchial asthma" },
        { id: 3, option: "Immunodeficiency" },
        { id: 4, option: "Other" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "ChronicDiseases",
      isMultiSelect: true,
    },
    {
      question: "Do you maintain your gut microbiome in any way?",
      answers: [
        {
          id: 1,
          option: " I regularly take fermented milk drinks and probiotics.",
        },
        {
          id: 2,
          option:
            " I take a course of lactobacillus after antibiotic treatment.",
        },
        {
          id: 3,
          option:
            " I eat 14 ounces of vegetables and fruit every day, get the right fats, and have adequate protein.",
        },
        { id: 4, option: " I don't know what that is" },
      ],
      backendKey: "Microbiome",
      isMultiSelect: false,
    },
    {
      question: "What colour is your urine?",
      answers: [
        { id: 1, option: "Light yellow or almost transparent" },
        { id: 2, option: "Blue colour" },
        { id: 3, option: "Pink Colour" },
        { id: 4, option: "Brown Colour" },
        { id: 5, option: "Orange Colour" },
        { id: 6, option: "Dark Colour" },
        { id: 7, option: "Red Colour" },
        { id: 8, option: "Prefer not to answer  " },
      ],
      backendKey: "Urine",
      isMultiSelect: false,
    },
    {
      question: "Do you take any immune-boosting medications?",
      answers: [
        { id: 1, option: "Vitamin D" },
        { id: 2, option: "Vitamin C" },
        { id: 3, option: "Zinc" },
        { id: 4, option: "Selenium" },
        { id: 5, option: "Iron" },
        { id: 6, option: "Multivitamins for a stronger immune system" },
        { id: 7, option: "No" },
      ],
      backendKey: "ImmuneBoostingMedication",
      isMultiSelect: false,
    },
    {
      question: "Have you had any infectious diseases?",
      answers: [
        { id: 2, option: "Chicken pox Rubella" },
        { id: 3, option: "Hepatitis" },
        { id: 1, option: "Mups" },
        { id: 4, option: "Measles" },
        { id: 5, option: "Whooping cough" },
        { id: 7, option: "Tuberculosis" },
        { id: 6, option: "No" },
      ],
      backendKey: "InfectiousDiseases",
      isMultiSelect: false,
    },
    {
      question: "Do you have vaccinations?",
      answers: [
        { id: 1, option: "I vaccinate according to the calendar" },
        { id: 2, option: "I vaccinate due to epidemiological conditions" },
        { id: 3, option: "I vaccinate if I travel to specific countries" },
        { id: 4, option: "Other" },
        { id: 5, option: "I don't vaccinate" },
      ],
      backendKey: "Vaccinations",
      isMultiSelect: false,
    },
    {
      question:
        "Have any of your family members been diagnosed with autoimmune diseases?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Rheumatoid arthitis" },
        { id: 3, option: "Systemic lupus erythematosus" },
        { id: 4, option: "Autoimmune thyroiditis" },
        { id: 7, option: "Type 1 diabetes" },
        { id: 5, option: "Other" },
        { id: 6, option: "No, no family members have any autoimmune diseases" },
      ],
      backendKey: "AutimmuneDiseases",
      isMultiSelect: false,
    },
  ];

  const [getImmunity, setGetImmunity] = useState({
    DescribesYouBestIM: "",
    LifeStyle: "",
    ChronicDiseases: "",
    Microbiome: "",
    Urine: "",
    ImmuneBoostingMedication: "",
    InfectiousDiseases: "",
    Vaccinations: "",
    AutimmuneDiseases: "",
  });

  const DigestiveAnswer = [
    {
      question: "Which of these best describes you? Select all that apply.",
      answers: [
        { id: 1, option: "I have frequent idigestion" },
        { id: 2, option: "I take enzymes and feel worse without them" },
        { id: 3, option: "I like to eat a lot and often" },
        { id: 4, option: "I often feel sick after eating" },
        { id: 5, option: " I get heartburn" },
        { id: 6, option: "If I don't eat, I get a headache" },
        { id: 7, option: "Nothing tastes good to me" },
        { id: 8, option: " I have to pee right after I eat" },
        { id: 9, option: "I often vomit bile" },
        { id: 10, option: "I eat too much" },
        { id: 11, option: "None of the above" },
      ],
      backendKey: "DescribesYouBestDG",
      isMultiSelect: true,
    },
    {
      question: "Do you have any outward signs of digestive distress?",
      answers: [
        { id: 1, option: "Bitter mouth after meals" },
        { id: 2, option: "Constipation" },
        { id: 3, option: "Bloody stools" },
        { id: 4, option: "I often have sores or issues in my mouth" },
        {
          id: 5,
          option:
            "Pain on the right side of the stomach after eating greasy foods",
        },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "DigestiveDistress",
      isMultiSelect: true,
    },
    {
      question: "Which of these best describes your bowel movements?",
      answers: [
        { id: 1, option: "Increased gas" },
        { id: 2, option: "Frequently constipated" },
        { id: 3, option: "Frequently liquid stools" },
        { id: 4, option: "Stinky, persistent smelling stools" },
        { id: 5, option: "Strange coloured stools" },
        { id: 6, option: "Stools with undigested food" },
        { id: 7, option: "Thin, pencil-like stools" },
        { id: 8, option: "Other" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "BowelMovements",
      isMultiSelect: true,
    },
    {
      question: "How often do you use chemicals to clean your home?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "I only use natural products" },
        { id: 3, option: "I wash everything with chemical cleaners" },
        { id: 4, option: "Other" },
      ],
      backendKey: "Chemicals",
      isMultiSelect: false,
    },
    {
      question: "What kind of pets do you have?",
      answers: [
        { id: 1, option: "Dog" },
        { id: 2, option: "Cat" },
        { id: 3, option: "Rabbit" },
        { id: 4, option: "Other" },
        { id: 5, option: "I don't have any pets" },
      ],
      backendKey: "Pets",
      isMultiSelect: false,
    },
    {
      question: "Do you eat raw meat, minced meat, or freshwater fish?",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "Occasionally" },
        { id: 3, option: "Often" },
      ],
      backendKey: "TypeOfMeat",
      isMultiSelect: false,
    },
    {
      question: "Are there any foods that you cannot eat?",
      answers: [
        { id: 1, option: "I don't eat meat" },
        { id: 2, option: "I don't eat fish" },
        { id: 3, option: "I cannot eat animal proteins" },
        { id: 4, option: "I cannot eat spicy foods" },
        { id: 5, option: "Other" },
        { id: 6, option: "No, I eat everything" },
      ],
      backendKey: "FoodCantEat",
      isMultiSelect: false,
    },
    {
      question: "Do you have any gastrointestinal diseases?",
      answers: [
        { id: 1, option: "Celiac Disease" },
        { id: 2, option: "Chhorn's disease" },
        { id: 3, option: "Non-specific ulcerative colitis" },
        { id: 4, option: "Diverticulitis" },
        { id: 5, option: "Other" },
        { id: 6, option: "No" },
      ],
      backendKey: "GastrointestinalDiseases",
      isMultiSelect: false,
    },
    {
      question: "Do you regularly take any medication?",
      answers: [
        { id: 1, option: "Aspirin" },
        { id: 2, option: "Nonsteroidal anti-inflammatory drugs" },
        { id: 3, option: "Corticosteroid hormones" },
        { id: 4, option: "Encapsulants" },
        { id: 5, option: "Antacids" },
        { id: 6, option: "No" },
      ],
      backendKey: "MedicationsDG",
      isMultiSelect: false,
    },
  ];

  const [getDigestive, setGetDigestive] = useState({
    DescribesYouBestDG: "",
    DigestiveDistress: "",
    BowelMovements: "",
    Chemicals: "",
    Pets: "",
    TypeOfMeat: "",
    FoodCantEat: "",
    GastrointestinalDiseases: "",
    MedicationsDG: "",
  });

  const NervesAnswer = [
    {
      question: "Have you experienced trauma to the brain or spinal cord?",
      answers: [
        { id: 1, option: "Yes, a head injury" },
        { id: 2, option: "Yes, a spinal cord injury" },
        { id: 3, option: "No" },
      ],
      backendKey: "trauma",
      isMultiSelect: false,
    },
    {
      question: "Are you currently experiencing any of these symptoms?",
      answers: [
        { id: 1, option: "Sleep disturbance or insomnia" },
        { id: 2, option: "Headaches or migraines" },
        { id: 3, option: "Frequent changes in blood pressure" },
        { id: 4, option: "Impaired sense of smell" },
        { id: 5, option: "Impaired sense of taste" },
        { id: 6, option: "Vision problems" },
        { id: 7, option: "Memory problems" },
        { id: 8, option: "Nervous tics" },
        { id: 9, option: "Obsessive thoughts or phobias" },
        { id: 10, option: "Impaired gait or coordination" },
        { id: 11, option: "Weakness in the limbs" },
        { id: 12, option: "Reduced capacity for work. sleepiness" },
        { id: 13, option: "Frequent coldsores on the lipso" },
        { id: 14, option: "None of the above" },
      ],
      backendKey: "Symptoms",
      isMultiSelect: true,
    },
    {
      question:
        "Have you been diagnosed with an infectious disease of the nervous system?",
      answers: [
        { id: 1, option: "Menigitis" },
        { id: 2, option: "Polio" },
        { id: 3, option: "Shingles herpes" },
        { id: 4, option: "Other" },
        { id: 5, option: "No" },
      ],
      backendKey: "InfectiousDisease",
      isMultiSelect: false,
    },
    {
      question:
        "Have you ever been diagnosed with genetic and hereditary diseases of the nervous system?",
      answers: [
        { id: 1, option: "Spinal muscular atrophy" },
        { id: 2, option: "Hereditary spastic paraplegia" },
        { id: 3, option: "Mucopolysaccharidosis" },
        { id: 4, option: "Hereditary neuropathy" },
        { id: 5, option: "Other" },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "GeneticDiseases",
      isMultiSelect: true,
    },
    {
      question: "Do any close relatives of yours have any neurodegenerative diseases?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Parkinson's disease" },
        { id: 3, option: "Alzheimer's disease" },
        { id: 4, option: "Multiple sclerosis" },
        { id: 5, option: "Epilepsy" },
        { id: 6, option: "Tumor" },
        { id: 7, option: "Other" },
        { id: 8, option: "No" },
      ],
      backendKey: "NeurodegenerativeDisease",
      isMultiSelect: false,
    },
    {
      question:
        "Have there been any surgical interventions on your brain or spinal cord?",
      answers: [
        { id: 1, option: "Cyst removal" },
        { id: 2, option: "Tumor removal" },
        { id: 3, option: "Vertebral surgery" },
        { id: 4, option: "Other" },
        { id: 5, option: "No" },
      ],
      backendKey: "SurgicalInterventions",
      isMultiSelect: false,
    },
    {
      question: "Have you noticed any peripheral nervous system disorders?",
      answers: [
        { id: 1, option: "Neuralgia" },
        { id: 2, option: "Lower back pain" },
        { id: 3, option: "Pain in the sacrum" },
        { id: 4, option: "Sciatic nerve inflammation" },
        { id: 5, option: "Parasthesias" },
        { id: 6, option: "Impaired feeling of the extremities" },
        { id: 7, option: "Other" },
        { id: 7, option: "No" },
      ],
      backendKey: "PeripheralDisorders",
      isMultiSelect: false,
    },
    {
      question: "Do you regularly take any of the following medications?",
      answers: [
        { id: 1, option: "Melatonin" },
        { id: 2, option: "Migraine medication" },
        { id: 3, option: "Nonsteroidal anti-inflammatory drugs" },
        { id: 4, option: "Hypotensive" },
        { id: 5, option: "Neuroleptics" },
        { id: 6, option: "Sleeping pills" },
        { id: 7, option: "Pyschotropics" },
        { id: 8, option: "Anti-herpetic drugs" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "MedicationsNV",
      isMultiSelect: true,
    },
    {
      question:
        "Have you ever experienced impaired circulation of the brain or spinal cord?",
      answers: [
        {
          id: 1,
          option:
            "Yes, due to a cerebral hemorrhage (stroke, aneurysm rupture, etc)",
        },
        { id: 2, option: "Yes, due dyscirculatory encephalopathy" },
        { id: 3, option: "Other" },
        { id: 4, option: "No" },
      ],
      backendKey: "ImpairedCirculations",
      isMultiSelect: false,
    },
    {
      question: "Do you bite your nails?",
      answers: [
        { id: 1, option: "Yes" },
        { id: 2, option: "No" },
      ],
      backendKey: "BiteNails",
      isMultiSelect: false,
    },
  ];

  const [getNerves, setGetNerves] = useState({
    trauma: "",
    Symptoms: "",
    InfectiousDisease: "",
    GeneticDiseases: "",
    NeurodegenerativeDisease: "",
    SurgicalInterventions: "",
    PeripheralDisorders: "",
    MedicationsNV: "",
    ImpairedCirculations: "",
    BiteNails: "",
  });

  const RespiratoryAnswer = [
    {
      question: "Do you have any chronic illnesses or breathing problems?",
      answers: [
        { id: 1, option: "Bronchial asthma" },
        { id: 2, option: "Chronic bronchitis" },
        { id: 3, option: "Lung inflammation several times a year" },
        { id: 4, option: "Cystic fibrosis" },
        { id: 5, option: "Other" },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "BreathingProblems",
      isMultiSelect: true,
    },
    {
      question: "Do you have any of these symptoms?",
      answers: [
        { id: 1, option: "Common fevers" },
        { id: 2, option: "Dry cough" },
        { id: 3, option: "Cough with phlegm" },
        { id: 4, option: "Sharp pain in the chest on deep inhalation" },
        { id: 5, option: "Difficulty breathing while exercising" },
        { id: 6, option: "Difficulty breathing while at rest" },
        { id: 7, option: "Other" },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "SymptomsRP",
      isMultiSelect: true,
    },
    {
      question:
        "Do you work in a factory with asbestos dust, flour dust, or construction dust?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Yes" },
        { id: 3, option: "I used to" },
      ],
      backendKey: "Working",
      isMultiSelect: false,
    },
    {
      question: "Do you have seasonal allergies?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "When i was a kid" },
        { id: 3, option: "Occasionally, but not every year" },
        { id: 4, option: "Yes, every Spring" },
        { id: 5, option: "Yes, all year round" },
      ],
      backendKey: "SeasonalAllergies",
      isMultiSelect: false,
    },
  ];

  const [getRespiratory, setGetRespiratory] = useState({
    BreathingProblems: "",
    SymptomsRP: "",
    Working: "",
    SeasonalAllergies: "",
  });

  const BloodAnswer = [
    {
      question: "Do you have any of the following symptoms?",
      answers: [
        { id: 1, option: "Dizziness" },
        { id: 2, option: "Flickers in front of eyes during physical activity" },
        { id: 3, option: "In creased fatigue" },
        { id: 4, option: "Weakness" },
        { id: 5, option: "Bleeding gums" },
        { id: 6, option: "Fine skin rash" },
        { id: 7, option: "Bruising and bruising easily" },
        { id: 8, option: "Frequent heavy nosebleeds" },
        { id: 9, option: "Enlraged lumphnodes" },
        { id: 10, option: "Rapid pulse" },
        { id: 11, option: "None of the above" },
      ],
      backendKey: "SymptomsBD",
      isMultiSelect: true,
    },
    {
      question: "Do you have an enlarged liver or spleen?",
      answers: [
        { id: 1, option: "Enlarged spleen" },
        { id: 2, option: "Enlarged liver" },
        { id: 3, option: "Enlarged liver and spleen" },
        { id: 4, option: "I don't know" },
        { id: 5, option: "No" },
      ],
      backendKey: "Enlarged",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medication on a regular basis?",
      answers: [
        { id: 1, option: "Nonsteroidal anti-inflammatory drugs" },
        { id: 2, option: "Antiaggregants" },
        { id: 3, option: "Iron supplements" },
        { id: 4, option: "Vitamin B12 supplements" },
        { id: 5, option: "Antihemophilic drugs" },
        { id: 6, option: "Antineoplastic drugs" },
        { id: 7, option: "Combined oral contraceptives" },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "MedicationsBD",
      isMultiSelect: true,
    },
    {
      question: "Which of these best describes your natural skin colour?",
      answers: [
        { id: 1, option: "My skin color is normal" },
        { id: 2, option: "My skin has a yellow hue" },
        { id: 3, option: "My skin is pale" },
        { id: 4, option: "My skin has a bluish hue" },
        { id: 5, option: "My skin has a green hue" },
        { id: 6, option: "My skin is flushed" },
      ],
      backendKey: "SkinColor",
      isMultiSelect: false,
    },
    {
      question: "What do your nails look like?",
      answers: [
        { id: 1, option: "Good" },
        { id: 2, option: "Vertical eidges" },
        { id: 3, option: "Yellow-ish colour " },
        { id: 4, option: "White lines and/or dots" },
        { id: 5, option: "Nail pitting" },
        { id: 6, option: "Barely visible lunulae" },
        { id: 7, option: "Breaking or splitting" },
        { id: 8, option: "Horizontal ridges" },
        { id: 9, option: "Continue" },
      ],
      backendKey: "Nails",
      isMultiSelect: false,
    },
    {
      question: "What colour is your stool?",
      answers: [
        { id: 1, option: "Brown" },
        { id: 2, option: "Dark brown" },
        { id: 3, option: "Light brown " },
        { id: 4, option: "Orange-coloured" },
        { id: 5, option: "Raddish-coloured" },
        { id: 6, option: "Green-coloured" },
        { id: 7, option: "Light yellow " },
        { id: 8, option: "Black-coloured" },
        { id: 9, option: "Greenish-black" },
        { id: 10, option: "Greyish-white" },
        { id: 11, option: "Prefer not to answer" },
      ],
      backendKey: "StoolColor",
      isMultiSelect: false,
    },
    {
      question: "Do you have or have you ever had a blood disorder?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Hemophilia" },
        { id: 3, option: "Thrombocytopenia " },
        { id: 4, option: "Thrombosis" },
        { id: 5, option: "Immunodeficiency, including HIV" },
        { id: 6, option: "Anemia" },
        { id: 7, option: "Leukemia " },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "BloodDisorder",
      isMultiSelect: true,
    },
    {
      question: "Have you had a blood transfusion or blood components?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "I don't know" },
        { id: 3, option: "Yes, with transfused red blood cells " },
        { id: 4, option: "Yes, with transfused plasma" },
        { id: 5, option: "Other" },
      ],
      backendKey: "BloodTransfusion",
      isMultiSelect: false,
    },
    {
      question: "Do you regularly experience pain in any part of your body?",
      answers: [
        { id: 1, option: "No, everything feels good" },
        { id: 2, option: "Pain in the central upper part of the chest" },
        { id: 3, option: "Abdominal pain on the right side" },
        { id: 4, option: "Pain in the head" },
        { id: 5, option: "Pain in the central upper part of the chest" },
        { id: 6, option: "Lower abdominal pain" },
        { id: 7, option: "Prefer not to answer" },
      ],
      backendKey: "Pain",
      isMultiSelect: false,
    },
    {
      question: "Have you had any of the following exotic diseases?",
      answers: [
        { id: 1, option: "Malaria" },
        { id: 2, option: "Yellow fever" },
        { id: 3, option: "Lyme disease" },
        { id: 4, option: "Typhus fever" },
        { id: 5, option: "Other" },
        { id: 6, option: "No" },
      ],
      backendKey: "ExoticDisease",
      isMultiSelect: false,
    },
  ];

  const [getBlood, setGetBlood] = useState({
    SymptomsBD: "",
    Enlarged: "",
    MedicationsBD: "",
    SkinColor: "",
    Nails: "",
    StoolColor: "",
    BloodDisorder: "",
    BloodTransfusion: "",
    Pain: "",
    ExoticDisease: "",
  });

  const HormonesAnswer = [
    {
      question: "Select all options that best describe you:",
      answers: [
        { id: 1, option: "Overweight" },
        { id: 2, option: "Prone to swelling" },
        { id: 3, option: "Low body temperature" },
        { id: 4, option: "Heart palpitations" },
        { id: 5, option: "Excess sweating" },
        { id: 6, option: "Rapid weight gain or loss" },
        { id: 7, option: "Shivering in the body, increased body temperature" },
        { id: 8, option: "Constant thinness with increased appetite" },
        { id: 9, option: "High blood pressure" },
        { id: 10, option: "Stretch marks on the body" },
        { id: 11, option: "None of these" },
      ],
      backendKey: "DescribeYouBest",
      isMultiSelect: true,
    },
    {
      question: "Have you noticed any unusual peculiarities or sensations?",
      answers: [
        { id: 1, option: "Ice water required to quench thirst" },
        { id: 2, option: "Tingling and burning in the fingers and toes" },
        { id: 3, option: "Frequent nightmares" },
        { id: 4, option: "Waking up with headaches and hunger" },
        { id: 5, option: "High collars cause a choking sensation" },
        { id: 6, option: "Fidgetiness and extreme emotionality" },
        { id: 7, option: "Frequent dry mouth even after drinking" },
        { id: 8, option: "Sudden visual disturbances" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "Peculiarities",
      isMultiSelect: true,
    },
    {
      question: "What is your blood pressure?",
      answers: [
        { id: 1, option: "Within normal ranges" },
        { id: 2, option: "Always low" },
        { id: 3, option: "Sometimes high" },
        { id: 4, option: "Always high" },
        { id: 5, option: "Sometimes extremely high (hypertensive crisis)" },
      ],
      backendKey: "BloodPressure",
      isMultiSelect: false,
    },
    {
      question: "Are you experiencing any hair problems?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Broken, split ends" },
        { id: 3, option: "Widespread hair loss at the back of the head" },
        { id: 4, option: "Gray hair" },
        { id: 5, option: "Widespread hair loss" },
        { id: 6, option: "Nested baldness with full losses in some places" },
        { id: 7, option: "Short locks of hair up to 1/2 in in length" },
        { id: 8, option: "Dull, lifeless hair and hair loss" },
        { id: 9, option: "Prefer not to answer" },
      ],
      backendKey: "HairProblems",
      isMultiSelect: false,
    },
    {
      question: "Do you have any plaque on your tongue?",
      answers: [
        { id: 1, option: "No or the plaque is transparent" },
        { id: 2, option: "White plaque" },
        { id: 3, option: "Yellow plaque" },
        { id: 4, option: "Green plaque" },
        { id: 5, option: "Orange plaque" },
        { id: 6, option: "Blue plaque" },
        { id: 7, option: "green-black plaque" },
        { id: 8, option: "Grey plaque" },
        { id: 9, option: "Prefer not to answer" },
      ],
      backendKey: "Plaque",
      isMultiSelect: false,
    },
    {
      question: "Do you take any metabolic medications on a regular basis?",
      answers: [
        { id: 1, option: "Blood glucose tablets" },
        { id: 2, option: "Sugar-lowering injectables" },
        { id: 3, option: "Hypotensive" },
        { id: 4, option: "Estrogen (androgen replacement therapy)" },
        { id: 5, option: "Combined oral contraceptives" },
        { id: 6, option: "Glucorticosteroids" },
        { id: 7, option: "Thyroid hormones" },
        { id: 8, option: "Other" },
        { id: 9, option: "No" },
      ],
      backendKey: "MetabolicMedications",
      isMultiSelect: false,
    },
    {
      question:
        "Are any of the following traceable among your close relatives?",
      answers: [
        { id: 1, option: "Multiple close relatives are overweight" },
        { id: 2, option: "Multiple close relatives are hypertensive" },
        { id: 3, option: "Both parents have type 2 diabetes" },
        { id: 4, option: "Thyroid abnormalities are common among relatives" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "TraceableRelatives",
      isMultiSelect: true,
    },
    {
      question: "Have you been diagnosed with a hormonal disorder?",
      answers: [
        { id: 1, option: "Somatotropin insufficiency" },
        { id: 2, option: "Autoimmune thyroiditis" },
        { id: 3, option: "Metabolic syndrome" },
        { id: 4, option: "Type 1 diabetes" },
        { id: 5, option: "Type 2 diabetes or prediabetes" },
        { id: 6, option: "Non-sugar diabetes" },
        { id: 7, option: "Osteoporosis" },
        { id: 8, option: "Vitamin deficiency" },
        { id: 9, option: "Vitamin overdoes" },
        { id: 10, option: "Infertility" },
        { id: 11, option: "Impotence" },
        { id: 12, option: "None of the above" },
      ],
      backendKey: "HormonalDisorders",
      isMultiSelect: true,
    },
    {
      question: "Have you had any specific surgical interventions?",
      answers: [
        { id: 1, option: "Thyroid gland removal" },
        { id: 2, option: "Thyroid nodules removal" },
        { id: 3, option: "Removal of the prostate" },
        { id: 4, option: "No" },
      ],
      backendKey: "SurgicalInterventionsHM",
      isMultiSelect: false,
    },
    {
      question: "Are you taking any of these vitamins and minerals?",
      answers: [
        { id: 1, option: "Vitamin D in high doeses" },
        { id: 2, option: "Vitamin D in prophylatic doses" },
        { id: 3, option: "Iron supplements" },
        { id: 4, option: "Zinc" },
        { id: 5, option: "Selenium" },
        { id: 6, option: "Calcium" },
        { id: 7, option: "None of the above" },
      ],
      backendKey: "Vitamins",
      isMultiSelect: true,
    },
  ];

  const [getHormones, setGetHormones] = useState({
    DescribeYouBest: "",
    Peculiarities: "",
    BloodPressure: "",
    HairProblems: "",
    Plaque: "",
    MetabolicMedications: "",
    TraceableRelatives: "",
    HormonalDisorders: "",
    SurgicalInterventionsHM: "",
    Vitamins: "",
  });

  const LiverAnswer = [
    {
      question: "Have you ever been diagnosed with viral hepatitis (jaundice)?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "I had jaundice as a child" },
        { id: 3, option: "I have hepatitis B" },
        { id: 4, option: "I have hepatitis C" },
        { id: 5, option: "I don't know" },
      ],
      backendKey: "Hepatitis",
      isMultiSelect: false,
    },
    {
      question: "Have you noticed any changes in your bodily waste?",
      answers: [
        { id: 1, option: "No change" },
        { id: 2, option: "Dark urine and light stool" },
        { id: 3, option: "Brown-tinged urine" },
        { id: 4, option: "Pale yellow or green liquid stools" },
        { id: 5, option: "Unstable stools, severe flatulence" },
        { id: 6, option: "Black stools" },
        { id: 7, option: "Whitish urine, like milk" },
      ],
      backendKey: "ChangeInBodilyWaste",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medications on a regular basis?",
      answers: [
        { id: 1, option: "Drugs for gout" },
        { id: 2, option: "Drugs for tuberculosis" },
        {
          id: 3,
          option:
            "Nonsteriodal anti-inflammatory drugs (For example, paracetamol and ibuprofen.)",
        },
        { id: 4, option: "Tetracycline antibiotics" },
        { id: 5, option: "Corticosteroid hormones" },
        { id: 6, option: "Antifungal agents" },
        { id: 7, option: "Valproic acid epilepsy medications" },
        { id: 8, option: "None of the above" },
      ],
      backendKey: "MedicationsLV",
      isMultiSelect: true,
    },
    {
      question: "Do you have any genetic conditions?",
      answers: [
        { id: 1, option: "Gilbert syndrome" },
        { id: 2, option: "Wilson's disease" },
        { id: 3, option: "Hemochromatosis" },
        { id: 4, option: "Tyrosinemia" },
        { id: 5, option: "Congenital liver and bile duct abnormalities" },
        { id: 6, option: "None of the above" },
      ],
      backendKey: "GeneticConditions",
      isMultiSelect: true,
    },
    {
      question: "How frequently do you eat fatty foods?",
      answers: [
        { id: 1, option: "Not at all" },
        { id: 2, option: "Rarely" },
        { id: 3, option: "Regulary" },
        { id: 4, option: "Frequently" },
        { id: 5, option: "Constantly" },
      ],
      backendKey: "FattyFoods",
      isMultiSelect: false,
    },
    {
      question:
        "Does your job involve toxic substances? (Pesticides, insecticides, arsenic, aldehydes, phenols, etc.)",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Yes" },
      ],
      backendKey: "ToxicSubstance",
      isMultiSelect: false,
    },
    {
      question: "Have you ever suffered from poisoning?",
      answers: [
        {
          id: 1,
          option:
            "Poisoning by industrial toxins (Pesticides, insecticides, arsenic, aldehydes, phenols, etc.)",
        },
        { id: 2, option: "Poisoning by mushrooms or plants" },
        { id: 3, option: "Poisoning from canned food (botulism)" },
        { id: 4, option: "Poisoning caused by salmonella" },
        { id: 5, option: "No" },
      ],
      backendKey: "Poisoning",
      isMultiSelect: false,
    },
    {
      question: "Select all symptoms you're currently experiencing:",
      answers: [
        { id: 1, option: "Burping rotten" },
        { id: 2, option: "Heartburn" },
        { id: 3, option: "Heaviness under the right side of the ribs" },
        { id: 4, option: "Bruising" },
        { id: 5, option: "Bright veins around navel" },
        { id: 6, option: "A bitter taste in the mouth" },
        { id: 7, option: "Constant thirst" },
        { id: 8, option: "Nausea and vomitting" },
        { id: 9, option: "Itchy skin" },
        { id: 10, option: "Fever" },
        { id: 11, option: "Constant fatigue or weakness" },
        { id: 12, option: "Yellowing eyeballs" },
        { id: 13, option: "Abdominal pain" },
        { id: 14, option: "None of these" },
      ],
      backendKey: "SymptomsLV",
      isMultiSelect: true,
    },
    {
      question: "Is there pain in your abdomen? If yes, describe it:",
      answers: [
        { id: 1, option: "No pain" },
        { id: 2, option: "Occasionally, unrelated to anything" },
        { id: 3, option: "Occasionally, elated to eating" },
        { id: 4, option: "Cramping on the right side" },
        { id: 5, option: "Slightly dull or aching pain in right upper side" },
        {
          id: 6,
          option:
            "Pain on the right side, radiating to clavicle and shoulder blade",
        },
      ],
      backendKey: "AbdominalPain",
      isMultiSelect: false,
    },
  ];

  const [getLiver, setGetLiver] = useState({
    Hepatitis: "",
    ChangeInBodilyWaste: "",
    MedicationsLV: "",
    GeneticConditions: "",
    FattyFoods: "",
    ToxicSubstance: "",
    Poisoning: "",
    SymptomsLV: "",
    AbdominalPain: "",
  });

  const CardioAnswer = [
    {
      question:
        "Do any of your close relatives have heart and vascular problems?",
      answers: [
        { id: 1, option: "Yes" },
        { id: 2, option: "No" },
        { id: 3, option: "I don't know" },
      ],
      backendKey: "RelativesWithDisease",
      isMultiSelect: false,
    },
    {
      question:
        "What heart and vascular problems do your close relatives have?",
      answers: [
        { id: 1, option: "High blood pressure" },
        { id: 2, option: "Myocardial infraction (heart attack)" },
        { id: 3, option: "Stroke" },
        { id: 4, option: "Type 2 diabetes" },
        { id: 5, option: "None of the above" },
      ],
      backendKey: "RelativesMeasurment",
      isMultiSelect: true,
    },
    {
      question: "Are you experiencing any of these symptoms?",
      answers: [
        { id: 1, option: "Increased fatigue" },
        { id: 2, option: "Shaking hands" },
        { id: 3, option: "Pale face or earlobes, blue lips" },
        { id: 4, option: "Spinal pain" },
        { id: 5, option: "Swelling in the lower extremities" },
        { id: 6, option: "Changes in pulse frequency or rythm" },
        {
          id: 7,
          option: "Irregular heart rhythm, feelings of sudden heart movements",
        },
        { id: 8, option: "Fainting for no reason" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "SymptomsCD",
      isMultiSelect: true,
    },
    {
      question: "What best describes your average blood pressure?",
      answers: [
        { id: 1, option: "Within the normal range" },
        { id: 2, option: "Always low" },
        { id: 3, option: "Sometime high" },
        { id: 4, option: "Always high" },
        { id: 5, option: "Sometimes extremely high (hypertensive crisis)" },
        { id: 6, option: "I don't know" },
      ],
      backendKey: "AverageBP",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medication on a regular basis?",
      answers: [
        { id: 1, option: "Nonsteriodal anti-inflammatories" },
        { id: 2, option: "Sulfonylurea class antidiabetic pills" },
        { id: 3, option: "Hypotensive" },
        { id: 4, option: "Asthma medications" },
        { id: 5, option: "Antiarrhythmic" },
        { id: 6, option: "Antineoplatic" },
        { id: 7, option: "Antiaggregants" },
        { id: 8, option: "None of these" },
      ],
      backendKey: "MedicationsCD",
      isMultiSelect: true,
    },
    {
      question: "What is your cholesterol level?",
      answers: [
        { id: 1, option: "I don't know" },
        { id: 2, option: "Within the normal range" },
        { id: 3, option: "Slightly above normal" },
        { id: 4, option: "Twice the normal level" },
      ],
      backendKey: "CholestrolCD",
      isMultiSelect: false,
    },
    {
      question: "Have you had any heart surgeries?",
      answers: [
        { id: 1, option: "Coronary artery bypass surgery" },
        { id: 2, option: "Recurrent aorto-coronary bypass" },
        { id: 3, option: "Valve replacement" },
        { id: 4, option: "Donor heart transplantation" },
        { id: 5, option: "No" },
      ],
      backendKey: "HeartSurgeries",
      isMultiSelect: false,
    },
    {
      question: "Do you have any chronic diseases?",
      answers: [
        { id: 1, option: "Arterial hypertension" },
        { id: 2, option: "Type 2 diabetes" },
        { id: 3, option: "Aortic aneurysm" },
        { id: 4, option: "Rheumatism" },
        { id: 5, option: "Asthma" },
        { id: 6, option: "None of these" },
      ],
      backendKey: "ChronicDisease",
      isMultiSelect: true,
    },
    {
      question:
        "Which of these best describes your diet over the past 3 months?",
      answers: [
        { id: 1, option: "Standard" },
        { id: 2, option: "Mediterranean" },
        { id: 3, option: "Vegetarian" },
        { id: 4, option: "Vegan" },
        { id: 5, option: "Mostly processed and sugar foods" },
        { id: 6, option: "Keto / LCHF" },
        { id: 7, option: "Paleo" },
        { id: 8, option: "Carnivore" },
        { id: 9, option: "Pescatarian" },
        { id: 10, option: "High protein" },
        { id: 11, option: "Autoimmune protocols" },
        { id: 12, option: "Other" },
      ],
      backendKey: "Diet",
      isMultiSelect: false,
    },
    {
      question: "Do you practice intermittent fasting?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Yes" },
        { id: 3, option: "Sometimes I fast for 72 hours" },
      ],
      backendKey: "Fasting",
      isMultiSelect: false,
    },
    {
      question:
        "How often do you workout? (Working out raises your heartbeat to at least 120-150bpm)",
      answers: [
        { id: 1, option: "Never" },
        { id: 2, option: "1-2 hrs per week" },
        { id: 3, option: "3-5hrs per week" },
        { id: 4, option: "6+hrs per week" },
      ],
      backendKey: "Workout",
      isMultiSelect: false,
    },
  ];

  const [getCardio, setGetCardio] = useState({
    RelativesWithDisease: "",
    RelativesMeasurment: "",
    SymptomsCD: "",
    AverageBP: "",
    MedicationsCD: "",
    CholestrolCD: "",
    HeartSurgeries: "",
    ChronicDisease: "",
    Diet: "",
    Fasting: "",
    Workout: "",
  });

  const UrogenitalAnswer = [
    {
      question: "Have you noticed any changes in urination?",
      answers: [
        { id: 1, option: "Pain when urinating" },
        { id: 2, option: "Blood when urinating" },
        { id: 3, option: "Full-feeling bladder" },
        {
          id: 4,
          option:
            "Urination requires great difficulty or pressure on the lower abdomen",
        },
        { id: 5, option: "Itching in the urethra" },
        { id: 6, option: "Decreased urine output" },
        { id: 7, option: "No" },
      ],
      backendKey: "Urination",
      isMultiSelect: false,
    },
    {
      question: "Which best describes your urine?",
      answers: [
        { id: 1, option: "Normal" },
        { id: 2, option: "A sharp, bad odor" },
        { id: 3, option: "Foamy" },
        { id: 4, option: "Cloudy with foul odor" },
        { id: 5, option: "Milk-white" },
      ],
      backendKey: "Description",
      isMultiSelect: false,
    },
    {
      question: "Do you commonly experience any of these symptoms?",
      answers: [
        { id: 1, option: "Swelling of the eyelids, face arms, and legs" },
        { id: 2, option: "Lower back pain" },
        { id: 3, option: "Slightly elevated temperature" },
        { id: 4, option: "Fatigue" },
        { id: 5, option: "Headaches" },
        { id: 6, option: "Unusual discharge from the urinary tract" },
        { id: 7, option: "Discomfort and brining sensation in the genitals" },
        { id: 8, option: "High blood pressure" },
        { id: 9, option: "None of the above" },
      ],
      backendKey: "SymptomsUG",
      isMultiSelect: true,
    },
    {
      question:
        "Do you commonly experience pain? Choose the option that best describes it:",
      answers: [
        { id: 1, option: "Aching, heavy pain on both sides of the lower back" },
        { id: 2, option: "Intense pain on one side of the lower back" },
        { id: 3, option: "A pulling sensation in the lower abdomen" },
        { id: 4, option: "Sharp pain radiating to the urethra and genitals" },
        { id: 5, option: "Aching pain in the groin" },
        { id: 6, option: "Renal colic" },
        { id: 7, option: "No pain" },
      ],
      backendKey: "GenitalPain",
      isMultiSelect: false,
    },
    {
      question: "Have you ever been diagnosed with kidney disease?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "I don't know" },
        { id: 3, option: "Yes, with inflammation" },
        { id: 4, option: "Yes, due to a chronic kidney problem" },
        { id: 5, option: "Yes, due to congenital kidney changes" },
      ],
      backendKey: "KidneyDisease",
      isMultiSelect: false,
    },
    {
      question: "Do you take any medication on regular basis?",
      answers: [
        { id: 1, option: "Nonsteriodal anti-inflammatory drugs" },
        { id: 2, option: "Aminoglycosides" },
        { id: 3, option: "Antifungal drugs" },
        { id: 4, option: "Antineoplastic drugs" },
        {
          id: 5,
          option: "ACE inhibitors (Angiotensin converting enzyme inhibitors)",
        },
        { id: 6, option: "Cyclosporines" },
        { id: 7, option: "None of these" },
      ],
      backendKey: "MedicationsUG",
      isMultiSelect: true,
    },
    {
      question: "Do you have any hereditary kidney diseases?",
      answers: [
        { id: 1, option: "No" },
        { id: 2, option: "Vitamin D-dependent rickets" },
        { id: 3, option: "Renal dysgenesis" },
        { id: 4, option: "Alport syndrome" },
        { id: 5, option: "Other" },
      ],
      backendKey: "HereditaryKidneyDisease",
      isMultiSelect: false,
    },
    {
      question: "How much fluid do you drink per day?",
      answers: [
        { id: 1, option: "600-900mL" },
        { id: 2, option: "900-1300mL" },
        { id: 3, option: "1300-1600mL" },
        { id: 4, option: "1600-2000mL" },
        { id: 5, option: "2000mL +" },
      ],
      backendKey: "QtyOfDrink",
      isMultiSelect: false,
    },
    {
      question: "Have you had any of these injuries?",
      answers: [
        { id: 1, option: "Contusion of the lumbar region" },
        { id: 2, option: "Burns over a large part of the body" },
        { id: 3, option: "Crush syndrom" },
        { id: 4, option: "None of the above" },
      ],
      backendKey: "Injuries",
      isMultiSelect: true,
    },
    {
      question:
        "Have you been diagnosed with any sexually transmitted diseases?",
      answers: [
        { id: 1, option: "Yes, treated" },
        { id: 2, option: "Yes, untreated" },
        { id: 3, option: "I have not, but my partner has" },
        { id: 4, option: "No" },
      ],
      backendKey: "STD",
      isMultiSelect: false,
    },
  ];

  const [getUrogenital, setGetUrogenital] = useState({
    Urination: "",
    Description: "",
    SymptomsUG: "",
    Pain: "",
    KidneyDisease: "",
    MedicationsUG: "",
    HereditaryKidneyDisease: "",
    QtyOfDrink: "",
    Injuries: "",
    STD: "",
  });

  const [getGender, setGetGender] = useState('');


  useEffect(() => {
    if (location.state) {
      const data = location.state;
      setUserName(`${data?.firstName} ${data?.lastName}`); // user name
      setGetGender(data?.gender);
      let UID = data?.id;
      if (UID) {
        fetchUserPercentages(UID);
      }
      async function fetchUserPercentages(id) {
        try {
          let config = {
            headers: {
              Authorization: token,
            },
          };
          const response = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/health-profile/fetch-percentage/${id}`,
            config
          );
          if (response.data) {
            setUserPercentages(response.data);
          }
        } catch (err) {
        }
      }

      if (data?.id != null) {
        const getUrogenitalInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/urogenital/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetUrogenital(res?.data?.urogenital);
            }
          } catch (error) {
          }
        };

        const getCardioInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/cardio/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetCardio(res?.data?.cardiovascular);
            }
          } catch (error) {
          }
        };

        const getLiverInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/liver/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetLiver(res?.data?.liver);
            }
          } catch (error) {
          }
        };

        const getHormonesInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/hormones/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetHormones(res?.data?.hormones);
            }
          } catch (error) {
          }
        };

        const getBloodInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/blood/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetBlood(res?.data?.data);
            }
          } catch (error) {
          }
        };

        const getRespiratoryInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/respiratory/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetRespiratory(res?.data?.respiratory);
            }
          } catch (error) {
          }
        };

        const getNervesInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/nerves/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetNerves(res?.data?.nerves);
            }
          } catch (error) {
          }
        };

        const getDigestiveInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/digestive/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetDigestive(res?.data?.digestive);
            }
          } catch (error) {
          }
        };

        const getImmunityInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/immunity/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetImmunity(res?.data?.immunity);
            }
          } catch (error) {
          }
        };

        const getBasicInfromation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/basic-info/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetBasicInfo(res?.data?.data[0]);
            } else {
              res?.status === 404;
            }
          } catch (error) {
          }
        };

        const getLifeStyleInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/lifestyle/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetLifeStyle(res?.data?.lifestyle);
            }
          } catch (error) {
          }
        };

        const getMedicalHistoryInformation = async () => {
          try {
            const res = await axios.get(
              `${process.env.REACT_APP_BASE_URL}/health-profile/medical-history/get/${data?.id}`,
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            if (res?.status === 200) {
              setGetMedicalHistory(res?.data.medicalHistory);
              console.log("DATA", res?.data.medicalHistory)
            } else {
              res?.status === 404;
            }
          } catch (error) {
          }
        };
        getBasicInfromation();
        getLifeStyleInformation();
        getMedicalHistoryInformation();
        getImmunityInformation();
        getDigestiveInformation();
        getNervesInformation();
        getRespiratoryInformation();
        getBloodInformation();
        getHormonesInformation();
        getLiverInformation();
        getCardioInformation();
        getUrogenitalInformation();
      }
    } else {
      navigate("/CustomerRequest");
    }
  }, [location.state]);

  return (
    <div className="main-Health-Profile-tab">
      <div className="Health-Profile-tab">
        <h1>Health Profile</h1>
      </div>
      <h2 className="innertitle">{userName}</h2>
      <p style={{ margin: "20px 0", fontSize: "22px", color: "var(--Slate)" }}>
        Your Health Profile is{" "}
        {ProfileCompletion(
          userPercentages?.ProfileCompletion?.CompletedPercentage
        )}
        % Completed
      </p>
      <div className="Health-Profile-loader">
        <span
          style={{
            width: `${ProfileCompletion(
              userPercentages?.ProfileCompletion?.CompletedPercentage
            )}%`,
          }}
        ></span>
      </div>
      <div className="Health-Profile-Content">
        <div className="Health-Profile-inner">
          <div className="Health-Profile-Information">
            <h1>Basic Information</h1>
          </div>
          <div className="Health-Profile-Height">
            <div className="Health-Profile-Age">
              <div className="d-flex flex-column align-items-center">
                <label htmlFor="">Age</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="21"
                  value={getBasicInfo?.age || 0}
                />
              </div>
              <div className="d-flex flex-column align-items-center">
                <label htmlFor="">Height</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="178cm"
                  value={getBasicInfo?.height || 0 + "cm"}
                />
              </div>
              <div className="d-flex flex-column align-items-center">
                <label htmlFor="">Weight</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="75kg"
                  value={getBasicInfo?.weight || 0 + "kg"}
                />
              </div>
              <div className="d-flex flex-column align-items-center">
                <label htmlFor="">Sex </label>
                <input
                  className="text-capitalize"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Male"
                  value={getBasicInfo?.sex}
                />
              </div>
            </div>
            <div className="Health-Profile-Whats d-flex flex-column">
              <label className="mob-label-prac-healthprofile" htmlFor="">Whats your main goal?</label>
              {getBasicInfo?.mainGoals?.map((item, index) => (
                <input
                  key={index}
                  className="mt-1"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Regulary track blood work and test results"
                  value={item?.title}
                />
              ))}
            </div>
          </div>
          <div className="Health-Profile-Information mt-5">
            <h1>LifeStyle</h1>
          </div>
          <div className="Health-Profile-Height">
            <div className="Health-Profile-smoke">
              {lifeStyleAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  <input
                    type="text"
                    name={question.backendKey}
                    id={question.backendKey}
                    disabled
                    value={
                      question.answers.find(
                        (answer) =>
                          answer.id === getLifeStyle[question.backendKey]
                      )?.option || "Not provided"
                    }
                  />
                </div>
              ))}
              {/* <div className="d-flex flex-column">
                <label htmlFor="">Do you smoke?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Used to smoke but no longer do"
                />
              </div> */}

              {/* <div className="d-flex flex-column">
                <label htmlFor="">How would you rate your diet?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Standard - A blend of healthy and unhealthy foods"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you drink alcohol?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Occasionally"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  How many units of alcohol do you drink per week?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="2-4 standard drink"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">How often do you exercise per week?</label>
                <input type="text" name="" id="" disabled placeholder="6+hrs" />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  How many hours do you sleep on average?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="6-7hrs"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">How often do you feel under stress?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Rarely"
                />
              </div>
              <div className="d-flex flex-column">
                <label style={{ marginBottom: "40px" }} htmlFor="">
                  How long do you stand per day (How sedentary is you<br></br>{" "}
                  occupation or how long do you stay sitting during the day)?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="8hrs +"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  How many steps do you take on average per day?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Sedentary - working at a desk, not walking much"
                />
              </div> */}
              <div className="d-flex flex-column">
                <label htmlFor="">
                  What is your Bone Mineral Density (BDM)
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Lorem ipsum"
                  value={getLifeStyle?.BDM}
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you know your body fat %</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="0"
                  value={getLifeStyle?.bodyFat + "%"}
                />
              </div>
              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  When did you last check your blood pressure?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Less than a month"
                />
              </div> */}
              {lifeStyleAnsweSecond.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  <input
                    type="text"
                    name={question.backendKey}
                    id={question.backendKey}
                    disabled
                    value={
                      question.answers.find(
                        (answer) =>
                          answer.id === getLifeStyle[question.backendKey]
                      )?.option || "Not provided"
                    }
                  />
                </div>
              ))}
              <div className="d-flex flex-column">
                <label htmlFor="">
                  What was your last blood pressure reading (if known)<br></br>{" "}
                  (mmHg)?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Lorem ipsum"
                  value={getLifeStyle?.lastBP}
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">What is your resting heart rate (RHR)?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="20-100"
                  value={getLifeStyle?.restingHeart}
                />
              </div>
            </div>
          </div>
          <div className="Health-Profile-Information mt-5">
            <h1>Medical History</h1>
          </div>
          <div className="Health-Profile-Height">
            <div className="Health-Profile-smoke">
              {MedicalHistoryAnswerMultiSelect.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {getMedicalHistory[question.backendKey]?.replace(/["\\]/g, "")
                    .split("^^^")
                    .map((item, index) => (
                      <input
                        key={index}
                        type="text"
                        name={question.backendKey}
                        id={question.backendKey}
                        disabled
                        value={
                          question.answers.find(
                            (answer) =>
                              answer.id === Number(item)
                          )?.option || "Not provided"
                        }
                      />
                    ))}
                </div>
              ))}
              <>
                {
                  getGender === "Male" ? MedicalHistoryAnswer.slice(0, 2).map((question) => (
                    <div key={question.backendKey} className="d-flex flex-column">
                      <label htmlFor={question.backendKey}>
                        {question.question}
                      </label>
                      <input
                        type="text"
                        name={question.backendKey}
                        id={question.backendKey}
                        disabled
                        value={
                          question.answers.find(
                            (answer) =>
                              answer.id === getMedicalHistory[question.backendKey]
                          )?.option || "Not provided"
                        }
                      />
                    </div>
                  )) : MedicalHistoryAnswer.map((question) => (
                    <div key={question.backendKey} className="d-flex flex-column">
                      <label htmlFor={question.backendKey}>
                        {question.question}
                      </label>
                      <input
                        type="text"
                        name={question.backendKey}
                        id={question.backendKey}
                        disabled
                        value={
                          question.answers.find(
                            (answer) =>
                              answer.id === getMedicalHistory[question.backendKey]
                          )?.option || "Not provided"
                        }
                      />
                    </div>
                  ))
                }
              </>
              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Have any of your family members been diagnosed with any of
                  <br></br> the following conditions?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Stroke"
                />
              </div> */}
              {getGender === "Male" ? <></> : <>
                <div className="d-flex flex-column">
                  <label htmlFor="">
                    How old were you when you had your last period??
                  </label>
                  <input
                    type="text"
                    name=""
                    id=""
                    disabled
                    placeholder="Not provided"
                    value={getMedicalHistory.LastPeriod}
                  />
                </div>
                <div className="d-flex flex-column">
                  <label htmlFor="">
                    How many days does your menstrual cycle typically last?
                  </label>
                  <input
                    type="text"
                    name=""
                    id=""
                    disabled
                    placeholder="Not provided"
                    value={getMedicalHistory.CycleTime}
                  />
                </div>
              </>}

              {/*               
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you suffered from any other conditions in the past
                  <br></br>
                  months?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Frequent headaches"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have any allergies?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Household chemicals"
                />
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Insect bites"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Which medications or supplements you take on a regular basis?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Hormones, including oral contraceptives"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  How often do you get distracted doing activities like reading
                  a<br></br> book, attending a meeting or working?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Quite often"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  In the last few months, how often have you felt very nervous
                  or<br></br> anxious?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Seldomly"
                />
              </div> */}
            </div>
          </div>
          <div className="Health-Profile-Information mt-5">
            <h1>Body System Questionnaires</h1>
          </div>
          <div className="Health-Profile-Height">
            <div className="Health-Profile-smoke">
              {/* Immunity */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Immunity
              </h3>

              {ImmunityAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getImmunity[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) =>
                            answer.id === getImmunity[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  margin: "20px 0",
                  padding: "7px 0",
                  borderRadius: "20px",
                }}
              >
                Digestive
              </h3>

              {DigestiveAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getDigestive[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) =>
                            answer.id === getDigestive[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}

              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Which of these best describe you? Select all that apply.
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="I take enzymes and feel worse without them"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you have any outward signs of digestive distress?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Bloody stools"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Which of these best describes your bowel movements?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Increased gas"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  How often do you use chemicals to clean your home?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="I only use natural products"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">What kind of pets do you have?</label>
                <input type="text" name="" id="" disabled placeholder="Cat" />
                <input type="text" name="" id="" disabled placeholder="Dog" />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you eat raw meat, minced meat, or freshwater fish?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Occasionally"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Are there any food that you cannot eats?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="No, I eat everything"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you have any gastrointestinal diseases?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Chhorn's disease"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you regularity take any medication?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Nonsteroidal anti-inflammatory drugs"
                />
              </div> */}

              {/* Nerves */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Nerves
              </h3>
              {NervesAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect ?
                    getNerves[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) => answer.id === getNerves[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}

              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you experienced trauma to the brain or spinal cord?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Yes, a head injury"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Are you currently experiencing any of these symptoms?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Sleep disturbance or insomnia"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you been diagnosed with an infectious disease of the
                  <br></br> nervous system?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Menigitis"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you ever been diagnosed with genetic and hereditary
                  diseases of the<br></br> nervous system?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Spinal muscular atrophy"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do any close relatives have any neurodegenerative diseases?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Alzheimer's disease"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have there been any surgical interventions on your brain or
                  <br></br> spinal cord?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Tumor removal"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you noticed any peripheral nervous system disorders?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Sciatic nerve inflammation"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you regularly take any of the following medications?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Nonsteroidal anti-inflammatory drugs"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you ever experienced impaired circulation of the brain or
                  <br></br> spinal cord?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Nonsteroidal anti-inflammatory drugs"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you bite your nails?</label>
                <input type="text" name="" id="" disabled placeholder="Yes" />
              </div> */}

              {/* Respiratory */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Respiratory
              </h3>
              {RespiratoryAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getRespiratory[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) =>
                            answer.id === getRespiratory[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}

              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you have any chronic illnesses or breathing problems?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Bronchial asthma"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have any of these symptoms?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Sharp pain in the chest on deep inhalation"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you work in a factory with asbestos dust, flour dust, or
                  <br></br> construction dust?
                </label>
                <input type="text" name="" id="" disabled placeholder="Yes" />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have seasonal allergies?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Occasionally, but not every year"
                />
              </div> */}

              {/* Blood */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Blood
              </h3>
              {BloodAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getBlood[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) => answer.id === getBlood[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}
              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you have any of the following symptoms?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Dizziness"
                />
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="In creased fatigue"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you have an enlarged liver or spleen?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Enlarged spleen"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you take any medication on a regular basis?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Nonsteroidal anti-inflammatory drugs"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have seasonal allergies?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Occasionally, but not every year"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Which of these best describes your natural skin colour?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="My skin color is normal"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">What do your nails look like?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Yellow-ish colour "
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">What colour is your stool?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Orange-coloured"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you have or have you ever had a blood disorder?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Thrombocytopenia"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you had a blood transfusion or blood components?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Yes, with transfused red blood cells"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you regularly experience pain in any part of your body?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Pain in the central upper part of the chest"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you had any of the following exotic diseases?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Yellow fever"
                />
              </div> */}

              {/* Hormones */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Hormones
              </h3>
              {HormonesAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getHormones[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) =>
                            answer.id === getHormones[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}
              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Select all options that best describe you:
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Overweight"
                />
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="In creased fatigue"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you noticed any unusual peculiarities or sensations?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Tingling and burning in the fingers and toes"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">What is your blood pressure</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Within normal ranges"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Are you experiencing any hair problems?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Widespread hair loss at the back of the head"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have any plaque on your tongue?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="White plaque"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you take any metabolic medications on a regular basis?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Blood glucose tablets"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Are any of the following traceable among your close relatives?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Multiple close relatives are hypertensive"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you been diagnosed with a hormonal disorder?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Somatotropin insufficiency"
                />
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Type 1 diabetes"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you had any specific surgical interventions?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Thyroid nodules removal"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  DAre you taking any of these vitamins and minerals?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Vitamin D in prophylatic doses"
                />
              </div> */}

              {/* Liver */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Liver
              </h3>
              {LiverAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getLiver[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) => answer.id === getLiver[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}
              {/* <div className="d-flex flex-column">
                <label style={{ textAlign: "center" }} htmlFor="">
                  Have you ever been diagnosed with viral hepatitis (jaundice?)
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="I had jaundice as a child"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Have you noticed any changes in your bodily waste?
                </label>
                <input
                  className="mt-4"
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Dark urine and light stool"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you take any medications on a regular basis?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Drugs for tuberculosis"
                />
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Type 1 diabetes"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have any genetic conditions?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Hemochromatosis"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have any genetic conditions?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Hemochromatosis"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">How frequently do you eat fatty foods?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Regulary"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Does your job involve toxic substances? (Pesticides,
                  insecticides,<br></br> arsenic, aldehydes, phenols, etc.)
                </label>
                <input type="text" name="" id="" disabled placeholder="No" />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Select all symptoms you&lsquo;re currently experiencing:
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Burping rotten"
                />
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="A bitter taste in the mouth"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Is there pain in your abdomen? If yes, describe it:
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Occasionally, unrelated to anything"
                />
              </div> */}

              {/* Cardiovascular */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Cardiovascular
              </h3>

              {CardioAnswer.map((question) => (
                <div key={question.backendKey} className="d-flex flex-column">
                  <label htmlFor={question.backendKey}>
                    {question.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getCardio[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question.backendKey}
                      id={question.backendKey}
                      disabled
                      value={
                        question.answers.find(
                          (answer) => answer.id === getCardio[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}
              {/* <div className="d-flex flex-column">
                <label htmlFor="">
                  Do any of your close relatives have heart and vascular
                  <br></br> problems?
                </label>
                <input type="text" name="" id="" disabled placeholder="Yes" />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  What heart and vascular problems do your close relatives
                  <br></br>
                  have?High blood pressure
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Myocardial infraction (heart attack)"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Are you experiencing any of these symptoms?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Pale face or earlobes, blue lips"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  What best describes your average blood pressure?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Within the normal range"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Do you take any medication on a regular basis?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Nonsteriodal anti-inflammatories"
                />
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Hypotensive"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">What is your cholesterol level?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Within the normal range"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Have you had any heart surgeries?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Coronary artery bypass surgery"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you have any chronic diseases?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Arterial hypertension"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  Which of these best describes your diet over the past 3
                  months?
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Standard"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">Do you practice intermittent fasting?</label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="Sometimes I fast for 72 hours"
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="">
                  How often do you workouts? (Working out raises your heartbeat
                  <br></br> to at least 120-150bpm)
                </label>
                <input
                  type="text"
                  name=""
                  id=""
                  disabled
                  placeholder="1-2 hrs per week"
                />
              </div> */}

              {/* Urogenital */}

              <h3
                style={{
                  textAlign: "center",
                  width: "100%",
                  backgroundColor: "var(--Slate)",
                  color: "white",
                  padding: "7px 0",
                  borderRadius: "20px",
                  margin: "20px 0",
                }}
              >
                Urogenital
              </h3>

              {UrogenitalAnswer?.map((question) => (
                <div key={question?.backendKey} className="d-flex flex-column">
                  <label htmlFor={question?.backendKey}>
                    {question?.question}
                  </label>
                  {question.isMultiSelect
                    ?
                    getUrogenital[question.backendKey]?.replace(/["\\]/g, "")
                      .split("^^^")
                      .map((item, index) => (
                        <input
                          key={index}
                          type="text"
                          name={question.backendKey}
                          id={question.backendKey}
                          disabled
                          value={
                            question.answers.find(
                              (answer) =>
                                answer.id === Number(item)
                            )?.option || "Not provided"
                          }
                        />
                      ))
                    :
                    <input
                      type="text"
                      name={question?.backendKey}
                      id={question?.backendKey}
                      disabled
                      value={
                        question?.answers?.find(
                          (answer) =>
                            answer?.id == getUrogenital[question.backendKey]
                        )?.option || "Not provided"
                      }
                    />
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthProfileTap;
