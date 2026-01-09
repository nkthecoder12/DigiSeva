export type ChatStep = {
  id: string;
  text: string;
  options: { label: string; nextStep: string }[];
};

export type ServiceFlow = {
  serviceId: string;
  serviceName: string;
  steps: Record<string, ChatStep>;
};

export const commonSteps: Record<string, ChatStep> = {
  restart: {
    id: "restart",
    text: "Would you like to start over or go back to the home page?",
    options: [
      { label: "Start Over", nextStep: "welcome" },
      { label: "Go to Home", nextStep: "exit" },
    ],
  },
  confused: {
    id: "confused",
    text: "No worries! I'm here to help. Would you like me to repeat the previous step or explain in simpler words?",
    options: [
      { label: "Repeat Previous Step", nextStep: "previous" },
      { label: "Explain Simply", nextStep: "simple" },
      { label: "Continue", nextStep: "next" },
    ],
  },
  complete: {
    id: "complete",
    text: "🎉 Congratulations! You've completed the guidance for this service. Your next step is to visit the actual portal with confidence!\n\nWould you like help with another service?",
    options: [
      { label: "Yes, help with another service", nextStep: "exit" },
      { label: "No, I'm done", nextStep: "goodbye" },
    ],
  },
  goodbye: {
    id: "goodbye",
    text: "Thank you for using DigiSeva! We hope this guidance was helpful. Good luck with your application! 🙏",
    options: [
      { label: "Start New Guidance", nextStep: "welcome" },
    ],
  },
};

export const incomeCertificateFlow: ServiceFlow = {
  serviceId: "income-certificate",
  serviceName: "Income Certificate",
  steps: {
    welcome: {
      id: "welcome",
      text: "Namaste! 🙏 Welcome to the Income Certificate guided demo.\n\nThis chatbot explains the steps, documents, and process in simple language. It does not submit any real application. In the actual government portal, you will follow these steps. Are you ready to begin?",
      options: [
        { label: "Yes, let's start!", nextStep: "experience" },
        { label: "Not now", nextStep: "goodbye" },
      ],
    },
    experience: {
      id: "experience",
      text: "Have you used online government services before?",
      options: [
        { label: "Yes, I have experience", nextStep: "applicant_type" },
        { label: "No, this is my first time", nextStep: "first_time_help" },
      ],
    },
    first_time_help: {
      id: "first_time_help",
      text: "No problem! I'll explain everything in simple words. Don't worry - just follow the buttons and I'll guide you.\n\nAre you ready to continue?",
      options: [
        { label: "Yes, continue", nextStep: "applicant_type" },
        { label: "I need more time", nextStep: "goodbye" },
      ],
    },
    applicant_type: {
      id: "applicant_type",
      text: "Are you applying for an Income Certificate for yourself or for a family member?",
      options: [
        { label: "For myself", nextStep: "aadhaar_check" },
        { label: "For a family member", nextStep: "family_member_info" },
      ],
    },
    family_member_info: {
      id: "family_member_info",
      text: "When applying for a family member, you'll need their documents and may need to provide authorization.\n\nDo you have their consent and documents ready?",
      options: [
        { label: "Yes, I have everything", nextStep: "aadhaar_check" },
        { label: "What documents do I need?", nextStep: "document_list" },
      ],
    },
    aadhaar_check: {
      id: "aadhaar_check",
      text: "Do you already have an Aadhaar card?",
      options: [
        { label: "Yes, I have Aadhaar", nextStep: "first_time_check" },
        { label: "No, I don't have Aadhaar", nextStep: "no_aadhaar" },
      ],
    },
    no_aadhaar: {
      id: "no_aadhaar",
      text: "⚠️ Aadhaar is required for this application. You'll need to first get an Aadhaar card.\n\nWould you like guidance on how to get an Aadhaar card?",
      options: [
        { label: "Yes, guide me", nextStep: "aadhaar_guidance" },
        { label: "I'll get it first", nextStep: "goodbye" },
      ],
    },
    aadhaar_guidance: {
      id: "aadhaar_guidance",
      text: "To get an Aadhaar card:\n1️⃣ Visit your nearest Aadhaar Enrollment Center\n2️⃣ Carry ID proof and address proof\n3️⃣ Complete biometric enrollment\n\nOnce you have Aadhaar, come back here for Income Certificate guidance!",
      options: [
        { label: "Got it, thank you!", nextStep: "goodbye" },
      ],
    },
    first_time_check: {
      id: "first_time_check",
      text: "Is this your first time applying for an Income Certificate?",
      options: [
        { label: "Yes, first time", nextStep: "document_list" },
        { label: "No, I've applied before", nextStep: "renewal_info" },
      ],
    },
    renewal_info: {
      id: "renewal_info",
      text: "Since you've applied before, you may have a faster process. Do you have your previous certificate number?",
      options: [
        { label: "Yes, I have it", nextStep: "document_list" },
        { label: "No, I don't have it", nextStep: "document_list" },
      ],
    },
    document_list: {
      id: "document_list",
      text: "📋 Here are the documents you'll need:\n\n✅ Aadhaar Card (original + photocopy)\n✅ Address Proof (Ration Card/Electricity Bill)\n✅ Income Proof (Salary Slip/Bank Statement)\n✅ Passport size photograph\n\nDo you have these documents ready?",
      options: [
        { label: "Yes, I have all documents", nextStep: "navigate_services" },
        { label: "What is Income Proof?", nextStep: "explain_income_proof" },
        { label: "I'm not sure", nextStep: "document_help" },
      ],
    },
    explain_income_proof: {
      id: "explain_income_proof",
      text: "📝 Income Proof can be:\n\n• Salary Slip (if you have a job)\n• Bank Statement (last 3 months)\n• Self-declaration (if self-employed)\n• Pension slip (if retired)\n\nDoes this help?",
      options: [
        { label: "Yes, now I understand", nextStep: "navigate_services" },
        { label: "I need more help", nextStep: "document_help" },
      ],
    },
    document_help: {
      id: "document_help",
      text: "Don't worry! You can proceed without all documents to understand the process. Just make sure to gather them before the actual application.\n\nWould you like to continue learning the steps?",
      options: [
        { label: "Yes, continue", nextStep: "navigate_services" },
        { label: "I'll gather documents first", nextStep: "goodbye" },
      ],
    },
    navigate_services: {
      id: "navigate_services",
      text: "📍 Step 1: Navigate to Services\n\nYou are on the service page. In the real portal, you would:\n1. Go to the Home page\n2. Click on 'Services' section\n3. Select 'Certificates' category\n\nShall I guide you to the next step?",
      options: [
        { label: "Next Step", nextStep: "select_certificate" },
        { label: "Repeat this step", nextStep: "navigate_services" },
        { label: "I need help", nextStep: "confused" },
      ],
    },
    select_certificate: {
      id: "select_certificate",
      text: "📍 Step 2: Select Income Certificate\n\nIn the actual government portal, you would select 'Income Certificate' from the list of certificates.\n\nShall we proceed to what the portal typically asks next?",
      options: [
        { label: "Yes, continue", nextStep: "fill_form" },
        { label: "No, I can't find it", nextStep: "help_finding" },
        { label: "Go back", nextStep: "navigate_services" },
      ],
    },
    help_finding: {
      id: "help_finding",
      text: "💡 Look for a card or button that says 'Income Certificate'. It might be under:\n• Revenue Services\n• Certificates\n• Citizen Services\n\nTry using the search bar if available. Did you find it now?",
      options: [
        { label: "Yes, continue", nextStep: "fill_form" },
        { label: "Still can't find", nextStep: "contact_help" },
      ],
    },
    contact_help: {
      id: "contact_help",
      text: "If you're still having trouble, you can:\n📞 Call helpline: 1800-XXX-XXXX\n🏢 Visit nearest CSC center\n\nWould you like to continue with the guidance anyway?",
      options: [
        { label: "Yes, continue", nextStep: "fill_form" },
        { label: "I'll try later", nextStep: "goodbye" },
      ],
    },
    fill_form: {
      id: "fill_form",
      text: "📍 Step 3: Understand the Application Details\n\nIn the actual government portal, you will be asked to provide:\n• Full Name (as per Aadhaar)\n• Address\n• Annual Income\n• Purpose of Certificate\n\nWould you like me to explain each item?",
      options: [
        { label: "Yes, explain each item", nextStep: "form_name" },
        { label: "Skip to review", nextStep: "review_form" },
      ],
    },
    form_name: {
      id: "form_name",
      text: "📝 Item 1: Full Name\n\nIn the portal, you will be asked for your name exactly as on your Aadhaar card. Even small differences can cause rejection.\n\nReady for the next item?",
      options: [
        { label: "Next item", nextStep: "form_address" },
        { label: "Repeat", nextStep: "form_name" },
      ],
    },
    form_address: {
      id: "form_address",
      text: "📝 Item 2: Address\n\nYou will be asked for your complete address including:\n• House/Flat number\n• Street name\n• Area/Locality\n• City and PIN code\n\nReady for the next item?",
      options: [
        { label: "Next item", nextStep: "form_income" },
        { label: "Repeat", nextStep: "form_address" },
      ],
    },
    form_income: {
      id: "form_income",
      text: "📝 Item 3: Annual Income\n\nYou will be asked for your total yearly income from all sources. Be honest — false declaration is punishable.\n\nExample: If monthly income is ₹20,000, annual income = ₹2,40,000",
      options: [
        { label: "Next item", nextStep: "form_purpose" },
        { label: "How to calculate?", nextStep: "income_calculation" },
      ],
    },
    income_calculation: {
      id: "income_calculation",
      text: "💡 To calculate annual income:\n\nMonthly Salary × 12 = Annual Income\n\nInclude:\n• Salary/wages\n• Business income\n• Rental income\n• Agricultural income\n\nDon't include one-time gifts or loans.",
      options: [
        { label: "Got it, next field", nextStep: "form_purpose" },
      ],
    },
    form_purpose: {
      id: "form_purpose",
      text: "📝 Item 4: Purpose\n\nYou will be asked to indicate why you need the certificate, such as:\n• Educational admission\n• Government scheme\n• Bank loan\n• Scholarship\n• Other\n\nReady to proceed?",
      options: [
        { label: "Next step", nextStep: "review_form" },
        { label: "Repeat", nextStep: "form_purpose" },
      ],
    },
    review_form: {
      id: "review_form",
      text: "📍 Step 4: Review (on the portal)\n\nBefore submission on the actual portal, you will be asked to review:\n• That all details are correct\n• Name matches Aadhaar exactly\n• Income is accurate\n• Required documents are attached\n\nWould you like a quick recap?",
      options: [
        { label: "Continue", nextStep: "submit_application" },
        { label: "Repeat", nextStep: "review_form" },
      ],
    },
    submit_application: {
      id: "submit_application",
      text: "📍 Step 5: Submission (on the portal)\n\nOn the actual government portal, you will submit the application. Typically you may need to:\n• Pay a small fee (₹10-50)\n• Enter an OTP sent to your phone\n\nYou should note your Application Number after submission.\n\nShall I explain how to track status next?",
      options: [
        { label: "Yes, track status", nextStep: "track_status" },
        { label: "Payment issues (info)", nextStep: "payment_help" },
      ],
    },
    payment_help: {
      id: "payment_help",
      text: "💡 If payment failed:\n1. Wait a few minutes\n2. Check your bank account\n3. Try again with different payment method\n4. If amount deducted, wait 24 hours for refund\n\nWould you like to try again?",
      options: [
        { label: "Yes, try again", nextStep: "submit_application" },
        { label: "I'll try later", nextStep: "goodbye" },
      ],
    },
    track_status: {
      id: "track_status",
      text: "📍 Step 6: Track Your Application\n\nYou can check status using your Application Number:\n1. Visit the portal\n2. Click 'Track Status'\n3. Enter Application Number\n\nCertificate usually arrives in 7-15 days.\n\nWould you like help tracking status later?",
      options: [
        { label: "Yes, explain tracking", nextStep: "tracking_guide" },
        { label: "No, I understand", nextStep: "complete" },
      ],
    },
    tracking_guide: {
      id: "tracking_guide",
      text: "📱 To track your application:\n\n1. Visit the same portal\n2. Look for 'Track Application' or 'Check Status'\n3. Enter your Application Number\n4. You'll see: Pending/In Progress/Approved/Rejected\n\n✅ If approved, you can download the certificate!",
      options: [
        { label: "Got it, thank you!", nextStep: "complete" },
      ],
    },
    ...commonSteps,
  },
};

export const birthCertificateFlow: ServiceFlow = {
  serviceId: "birth-certificate",
  serviceName: "Birth Certificate",
  steps: {
    welcome: {
      id: "welcome",
      text: "Namaste! 🙏 Welcome to the Birth Certificate guided demo.\n\nThis chatbot explains the steps, documents, and process in simple language. It does not submit any real application. In the actual government portal, you will follow these steps. Are you ready?",
      options: [
        { label: "Yes, let's start!", nextStep: "registration_type" },
        { label: "Not now", nextStep: "goodbye" },
      ],
    },
    registration_type: {
      id: "registration_type",
      text: "Is the birth registration for a newborn (within 21 days) or is it a delayed registration?",
      options: [
        { label: "Newborn (within 21 days)", nextStep: "newborn_docs" },
        { label: "Delayed Registration", nextStep: "delayed_info" },
      ],
    },
    newborn_docs: {
      id: "newborn_docs",
      text: "📋 For newborn registration, you'll need:\n\n✅ Hospital Discharge Summary\n✅ Both parents' Aadhaar cards\n✅ Marriage Certificate\n✅ Proof of Address\n\nDo you have these ready?",
      options: [
        { label: "Yes, I have all", nextStep: "navigate_portal" },
        { label: "What if born at home?", nextStep: "home_birth" },
        { label: "Missing some documents", nextStep: "missing_docs" },
      ],
    },
    home_birth: {
      id: "home_birth",
      text: "For home births, instead of hospital summary, you'll need:\n\n• Affidavit from the person who assisted the birth\n• Self-declaration by parents\n• Village head or Gram Panchayat certificate\n\nShall I continue with the process?",
      options: [
        { label: "Yes, continue", nextStep: "navigate_portal" },
        { label: "How to get affidavit?", nextStep: "affidavit_help" },
      ],
    },
    affidavit_help: {
      id: "affidavit_help",
      text: "To get an affidavit:\n\n1. Visit a Notary office\n2. State the birth details\n3. Get it typed on stamp paper\n4. Notary will sign and stamp it\n\nCost: Usually ₹50-100",
      options: [
        { label: "Got it, continue", nextStep: "navigate_portal" },
      ],
    },
    delayed_info: {
      id: "delayed_info",
      text: "⚠️ For delayed registration (after 21 days), you may need:\n\n• Additional affidavit\n• Late fee payment\n• School records (if child is older)\n• Magistrate order (if very delayed)\n\nHow late is the registration?",
      options: [
        { label: "Within 1 year", nextStep: "delayed_one_year" },
        { label: "More than 1 year", nextStep: "delayed_more" },
      ],
    },
    delayed_one_year: {
      id: "delayed_one_year",
      text: "For registration within 1 year:\n• Normal documents required\n• Late fee of ₹50-100\n• Declaration form\n\nThe process is similar to normal registration.",
      options: [
        { label: "Continue with process", nextStep: "newborn_docs" },
      ],
    },
    delayed_more: {
      id: "delayed_more",
      text: "For registration after 1 year:\n• Magistrate order may be required\n• Additional documents for proof\n• Higher fees apply\n\nI recommend visiting your local Municipal office for guidance specific to your case.",
      options: [
        { label: "Understood, continue anyway", nextStep: "newborn_docs" },
        { label: "I'll visit office first", nextStep: "goodbye" },
      ],
    },
    missing_docs: {
      id: "missing_docs",
      text: "That's okay! Let me know which document you're missing and I'll help:\n\nWhich document is missing?",
      options: [
        { label: "Hospital Summary", nextStep: "missing_hospital" },
        { label: "Marriage Certificate", nextStep: "missing_marriage" },
        { label: "Parents' Aadhaar", nextStep: "missing_aadhaar" },
      ],
    },
    missing_hospital: {
      id: "missing_hospital",
      text: "To get Hospital Discharge Summary:\n\n1. Visit the hospital where birth occurred\n2. Go to Medical Records department\n3. Request a copy with mother's name and date\n4. Usually free or minimal fee\n\nOnce you have it, come back for the next steps!",
      options: [
        { label: "Got it, continue", nextStep: "navigate_portal" },
        { label: "I'll get it first", nextStep: "goodbye" },
      ],
    },
    missing_marriage: {
      id: "missing_marriage",
      text: "If you don't have Marriage Certificate:\n\n• You can provide an affidavit of marriage\n• Or apply for Marriage Certificate first\n• Some states accept joint declaration\n\nWould you like to continue?",
      options: [
        { label: "Yes, continue", nextStep: "navigate_portal" },
      ],
    },
    missing_aadhaar: {
      id: "missing_aadhaar",
      text: "Aadhaar is essential. To get one:\n\n1. Visit nearest Aadhaar center\n2. Carry ID and address proof\n3. Complete biometrics\n4. Aadhaar arrives in 15-20 days\n\nGet Aadhaar first, then apply for Birth Certificate.",
      options: [
        { label: "Okay, I'll get Aadhaar first", nextStep: "goodbye" },
      ],
    },
    navigate_portal: {
      id: "navigate_portal",
      text: "📍 Step 1: Access the Portal\n\nTo register a birth:\n1. Visit your state's RGI portal or\n2. Visit the Municipal Corporation website\n3. Look for 'Birth Registration'\n\nAre you on the portal?",
      options: [
        { label: "Yes, I'm there", nextStep: "fill_details" },
        { label: "How to find the portal?", nextStep: "portal_help" },
      ],
    },
    portal_help: {
      id: "portal_help",
      text: "💡 To find your portal:\n\n1. Search '[Your State] birth registration online'\n2. Or visit: crsorgi.gov.in\n3. Select your state\n4. Choose 'Citizen Registration'\n\nDid you find it?",
      options: [
        { label: "Yes, found it", nextStep: "fill_details" },
        { label: "I'll search now", nextStep: "fill_details" },
      ],
    },
    fill_details: {
      id: "fill_details",
      text: "📍 Step 2: Fill Birth Details\n\nEnter the following information:\n\n👶 Child's Details:\n• Date of birth\n• Place of birth\n• Gender\n• Name (if decided)\n\nReady for parent details?",
      options: [
        { label: "Yes, next", nextStep: "parent_details" },
        { label: "Can I add name later?", nextStep: "name_later" },
      ],
    },
    name_later: {
      id: "name_later",
      text: "Yes! You can register birth without a name and add it later (usually within 15 days for free).\n\nJust leave the name field blank and select 'Name will be added later'.",
      options: [
        { label: "Got it, continue", nextStep: "parent_details" },
      ],
    },
    parent_details: {
      id: "parent_details",
      text: "📍 Step 3: Parent Details\n\nEnter:\n\n👨 Father's Information:\n• Full name (as per Aadhaar)\n• Aadhaar number\n• Occupation\n\n👩 Mother's Information:\n• Full name (as per Aadhaar)\n• Aadhaar number\n\nAll details entered?",
      options: [
        { label: "Yes, done", nextStep: "upload_docs" },
        { label: "What if father unknown?", nextStep: "single_parent" },
      ],
    },
    single_parent: {
      id: "single_parent",
      text: "For single parent registration:\n• Father's details can be marked as 'Not Applicable'\n• Mother's details are mandatory\n• Additional affidavit may be required\n\nContact your local registration office for specific guidance.",
      options: [
        { label: "Understood, continue", nextStep: "upload_docs" },
      ],
    },
    upload_docs: {
      id: "upload_docs",
      text: "📍 Step 4: Upload Documents\n\nUpload scanned copies of:\n\n📎 Hospital discharge summary\n📎 Parents' Aadhaar cards\n📎 Address proof\n\n💡 Tip: Keep file size under 1MB. PDF or JPG format works best.",
      options: [
        { label: "Done uploading", nextStep: "review_submit" },
        { label: "How to scan?", nextStep: "scan_help" },
      ],
    },
    scan_help: {
      id: "scan_help",
      text: "📱 Easy ways to scan:\n\n1. Use phone camera in good light\n2. Use scanning apps (Google Drive, CamScanner)\n3. Visit cyber cafe for ₹10-20 per page\n\nMake sure text is readable!",
      options: [
        { label: "Got it, documents ready", nextStep: "review_submit" },
      ],
    },
    review_submit: {
      id: "review_submit",
      text: "📍 Step 5: Review & Submit\n\n⚠️ Check all details carefully:\n• Birth date and place correct?\n• Parent names match Aadhaar?\n• Documents uploaded properly?\n\nAfter submission, you'll get an acknowledgment number.",
      options: [
        { label: "After submission (what happens)", nextStep: "after_submit" },
        { label: "Go back and check", nextStep: "fill_details" },
      ],
    },
    after_submit: {
      id: "after_submit",
      text: "✅ Application Submitted!\n\n📝 Note down your acknowledgment number.\n\nNext steps:\n1. Hospital/Municipality will verify\n2. Certificate ready in 7-15 days\n3. Collect from office or download online\n\nWould you like to know how to track status?",
      options: [
        { label: "Yes, explain tracking", nextStep: "track_info" },
        { label: "No, I'm done", nextStep: "complete" },
      ],
    },
    track_info: {
      id: "track_info",
      text: "📱 To track your application:\n\n1. Visit the same portal\n2. Click 'Track Application'\n3. Enter acknowledgment number\n4. Check status: Processing/Ready/Dispatched\n\n🎉 Once approved, download your certificate!",
      options: [
        { label: "Thank you!", nextStep: "complete" },
      ],
    },
    ...commonSteps,
  },
};

export const scholarshipFlow: ServiceFlow = {
  serviceId: "scholarship",
  serviceName: "Scholarship Application",
  steps: {
    welcome: {
      id: "welcome",
      text: "Namaste! 🙏 Welcome to the Scholarship Application guided demo.\n\nThis chatbot explains the steps, documents, and process in simple language. It does not submit any real application. In the actual government portal, you will follow these steps. Are you ready?",
      options: [
        { label: "Yes, let's start!", nextStep: "education_level" },
        { label: "Not now", nextStep: "goodbye" },
      ],
    },
    education_level: {
      id: "education_level",
      text: "What is your current education level?",
      options: [
        { label: "School (Class 1-12)", nextStep: "school_type" },
        { label: "Undergraduate (College)", nextStep: "ug_scholarships" },
        { label: "Postgraduate (Masters/PhD)", nextStep: "pg_scholarships" },
      ],
    },
    school_type: {
      id: "school_type",
      text: "Are you studying in a government or private school?",
      options: [
        { label: "Government School", nextStep: "govt_school_options" },
        { label: "Private School", nextStep: "private_school_options" },
      ],
    },
    govt_school_options: {
      id: "govt_school_options",
      text: "Great! Government school students can apply for:\n\n🎓 Pre-Matric Scholarship\n🎓 National Means-cum-Merit Scholarship\n🎓 State-specific scholarships\n\nWhich one interests you?",
      options: [
        { label: "Pre-Matric Scholarship", nextStep: "pre_matric" },
        { label: "Merit Scholarship", nextStep: "merit_scholarship" },
        { label: "Show me all options", nextStep: "scholarship_list" },
      ],
    },
    private_school_options: {
      id: "private_school_options",
      text: "Private school students can apply for:\n\n🎓 Minority scholarships (if applicable)\n🎓 Merit-based scholarships\n🎓 Category-specific scholarships\n\nWould you like to see eligibility?",
      options: [
        { label: "Yes, show eligibility", nextStep: "eligibility_check" },
        { label: "Continue with application", nextStep: "document_list" },
      ],
    },
    ug_scholarships: {
      id: "ug_scholarships",
      text: "For undergraduate students:\n\n🎓 Post-Matric Scholarship\n🎓 Central Sector Scholarship\n🎓 INSPIRE Scholarship (Science)\n🎓 AICTE Pragati (Engineering)\n\nWould you like details on any?",
      options: [
        { label: "Post-Matric Scholarship", nextStep: "post_matric" },
        { label: "Central Sector", nextStep: "central_sector" },
        { label: "Continue to application", nextStep: "eligibility_check" },
      ],
    },
    pg_scholarships: {
      id: "pg_scholarships",
      text: "For postgraduate students:\n\n🎓 UGC Fellowship\n🎓 CSIR Fellowship\n🎓 Maulana Azad Fellowship\n🎓 State PG Scholarships\n\nMost require qualifying exams like NET/GATE.",
      options: [
        { label: "Tell me more", nextStep: "pg_details" },
        { label: "Continue to application", nextStep: "eligibility_check" },
      ],
    },
    pre_matric: {
      id: "pre_matric",
      text: "📚 Pre-Matric Scholarship:\n\nFor: Class 1-10 students\nAmount: ₹225-1000/month\nEligibility:\n• Family income < ₹2.5 lakh/year\n• Belongs to SC/ST/OBC/Minority\n\nWant to apply?",
      options: [
        { label: "Yes, apply now", nextStep: "document_list" },
        { label: "Check other scholarships", nextStep: "scholarship_list" },
      ],
    },
    merit_scholarship: {
      id: "merit_scholarship",
      text: "📚 National Merit Scholarship:\n\nFor: Class 9-12 students\nAmount: ₹12,000/year\nEligibility:\n• 55%+ marks in Class 8\n• Family income < ₹3.5 lakh/year\n\nSelection through exam.",
      options: [
        { label: "How to apply?", nextStep: "document_list" },
        { label: "Check other options", nextStep: "scholarship_list" },
      ],
    },
    post_matric: {
      id: "post_matric",
      text: "📚 Post-Matric Scholarship:\n\nFor: Class 11 onwards\nAmount: Tuition fees + maintenance\nEligibility:\n• SC/ST/OBC/Minority\n• Family income criteria\n\nApply on National Scholarship Portal.",
      options: [
        { label: "Start application", nextStep: "document_list" },
        { label: "Back to options", nextStep: "ug_scholarships" },
      ],
    },
    central_sector: {
      id: "central_sector",
      text: "📚 Central Sector Scholarship:\n\nFor: Undergraduate students\nAmount: ₹10,000-20,000/year\nEligibility:\n• Top 20 percentile in Class 12\n• Family income < ₹8 lakh/year\n\nNo caste restriction!",
      options: [
        { label: "Start application", nextStep: "document_list" },
        { label: "Back to options", nextStep: "ug_scholarships" },
      ],
    },
    pg_details: {
      id: "pg_details",
      text: "📚 PG Scholarships require:\n\n• Qualifying exam (NET/GATE/GPAT)\n• Good academic record\n• Research proposal (for fellowship)\n\nAmount ranges from ₹12,000-35,000/month!",
      options: [
        { label: "How to prepare?", nextStep: "pg_prep" },
        { label: "Apply for scholarship", nextStep: "document_list" },
      ],
    },
    pg_prep: {
      id: "pg_prep",
      text: "💡 To prepare for scholarship exams:\n\n1. Study previous year papers\n2. Join coaching if needed\n3. Apply early for exam\n4. Check subject-specific books\n\nExams held twice a year (June/December).",
      options: [
        { label: "Continue to application", nextStep: "document_list" },
      ],
    },
    scholarship_list: {
      id: "scholarship_list",
      text: "📋 Available Scholarships:\n\n1. Pre-Matric (Class 1-10)\n2. Post-Matric (Class 11+)\n3. Merit-cum-Means\n4. Central Sector (UG)\n5. Minority Scholarship\n\nWhich would you like to explore?",
      options: [
        { label: "Continue to apply", nextStep: "eligibility_check" },
        { label: "I'm confused, help me", nextStep: "confused" },
      ],
    },
    eligibility_check: {
      id: "eligibility_check",
      text: "Let me check your eligibility.\n\nDo you belong to any of these categories?",
      options: [
        { label: "SC/ST", nextStep: "document_list" },
        { label: "OBC", nextStep: "document_list" },
        { label: "Minority", nextStep: "document_list" },
        { label: "General (Merit-based)", nextStep: "document_list" },
      ],
    },
    document_list: {
      id: "document_list",
      text: "📋 Documents needed for scholarship:\n\n✅ Aadhaar Card\n✅ Income Certificate (< ₹2.5 lakh usually)\n✅ Caste Certificate (if applicable)\n✅ Previous marksheet\n✅ Bank account (in student's name)\n✅ Passport photo\n\nDo you have these?",
      options: [
        { label: "Yes, I have all", nextStep: "nsp_registration" },
        { label: "How to get Income Certificate?", nextStep: "income_cert_help" },
        { label: "Need bank account help", nextStep: "bank_help" },
      ],
    },
    income_cert_help: {
      id: "income_cert_help",
      text: "To get Income Certificate:\n\n1. Apply at local Tehsil office\n2. Submit father's income proof\n3. Get it within 7-15 days\n4. Cost: ₹10-50\n\nOr apply online through your state portal!",
      options: [
        { label: "Got it, continue", nextStep: "nsp_registration" },
      ],
    },
    bank_help: {
      id: "bank_help",
      text: "💳 Student Bank Account:\n\nScholarship must go to student's own account.\n\n1. Visit any bank with Aadhaar\n2. Open zero-balance account\n3. Get passbook and cheque book\n4. Link mobile for SMS alerts",
      options: [
        { label: "Got it, continue", nextStep: "nsp_registration" },
      ],
    },
    nsp_registration: {
      id: "nsp_registration",
      text: "📍 Step 1: Register on NSP\n\nNational Scholarship Portal (scholarships.gov.in)\n\n1. Click 'New Registration'\n2. Enter Aadhaar number\n3. Verify with OTP\n4. Create username and password\n\nHave you registered?",
      options: [
        { label: "Yes, I'm registered", nextStep: "login_apply" },
        { label: "I'll register now", nextStep: "login_apply" },
        { label: "Facing issues", nextStep: "registration_help" },
      ],
    },
    registration_help: {
      id: "registration_help",
      text: "⚠️ Common registration issues:\n\n• Aadhaar not linked to mobile? Visit Aadhaar center\n• Name mismatch? Update in Aadhaar first\n• OTP not received? Wait and retry\n\nFor help: 0120-6619540",
      options: [
        { label: "Problem solved, continue", nextStep: "login_apply" },
      ],
    },
    login_apply: {
      id: "login_apply",
      text: "📍 Step 2: Login and Apply (on the portal)\n\nOn the National Scholarship Portal, you will:\n1. Login with your credentials\n2. Choose 'Fresh Application'\n3. Select scholarship type\n4. You will be asked to provide required details\n5. Upload documents\n\nWould you like me to explain the sections you will see?",
      options: [
        { label: "Yes, explain sections", nextStep: "form_filling" },
        { label: "Skip to submission", nextStep: "submit_verify" },
      ],
    },
    form_filling: {
      id: "form_filling",
      text: "📝 Form Sections (on the portal):\n\n1. Personal Details - from Aadhaar\n2. Academic Details - current class, school\n3. Contact Details - address, phone\n4. Bank Details - account number, IFSC\n5. Document Upload - required certificates\n\nThis demo only explains what you will be asked on the portal.",
      options: [
        { label: "Next step", nextStep: "submit_verify" },
        { label: "What is IFSC?", nextStep: "ifsc_help" },
      ],
    },
    ifsc_help: {
      id: "ifsc_help",
      text: "💡 IFSC Code:\n\nIt's an 11-character code for your bank branch.\n\nFind it on:\n• Cheque book\n• Passbook first page\n• Bank's website\n• Google 'IFSC [Bank Name] [Branch]'",
      options: [
        { label: "Got it, continue", nextStep: "submit_verify" },
      ],
    },
    submit_verify: {
      id: "submit_verify",
      text: "📍 Step 3: Submit for Verification\n\nAfter online submission:\n1. Take printout of application\n2. Get it verified by school/college\n3. Principal will approve online\n4. Then goes to district for final approval\n\nDid you submit?",
      options: [
        { label: "Yes, submitted!", nextStep: "tracking_info" },
        { label: "Principal verification?", nextStep: "institute_verify" },
      ],
    },
    institute_verify: {
      id: "institute_verify",
      text: "👨‍🏫 Institute Verification:\n\nYour school/college verifies:\n• You're a genuine student\n• Documents are correct\n• Details match records\n\nSubmit printed form to office and follow up!",
      options: [
        { label: "Understood, continue", nextStep: "tracking_info" },
      ],
    },
    tracking_info: {
      id: "tracking_info",
      text: "📱 Track Your Scholarship:\n\n1. Login to NSP\n2. Check 'Application Status'\n3. Statuses: Submitted → Institute Verified → District Approved → Sanctioned\n\n💰 Money comes directly to bank account!\n\nTimeline: 2-6 months after deadline.",
      options: [
        { label: "Great, thank you!", nextStep: "complete" },
      ],
    },
    ...commonSteps,
  },
};

export const propertyRegistrationFlow: ServiceFlow = {
  serviceId: "property-registration",
  serviceName: "Property Registration",
  steps: {
    welcome: {
      id: "welcome",
      text: "Namaste! 🙏 Welcome to the Property Registration guided demo.\n\nThis chatbot explains the steps, documents, and process in simple language. It does not submit any real application. In the actual government portals/offices, you will follow these steps. Are you ready?",
      options: [
        { label: "Yes, let's start!", nextStep: "transaction_type" },
        { label: "Not now", nextStep: "goodbye" },
      ],
    },
    transaction_type: {
      id: "transaction_type",
      text: "What type of property transaction is this?",
      options: [
        { label: "Buying a property", nextStep: "buying_docs" },
        { label: "Selling a property", nextStep: "selling_docs" },
        { label: "Gift/Inheritance", nextStep: "gift_docs" },
      ],
    },
    buying_docs: {
      id: "buying_docs",
      text: "📋 As a buyer, you'll need:\n\n✅ Aadhaar Card\n✅ PAN Card\n✅ Sale Deed (prepared by lawyer)\n✅ Stamp duty payment\n✅ 2 witnesses with Aadhaar\n\nDo you have a lawyer?",
      options: [
        { label: "Yes, I have a lawyer", nextStep: "document_verification" },
        { label: "No, do I need one?", nextStep: "lawyer_help" },
      ],
    },
    selling_docs: {
      id: "selling_docs",
      text: "📋 As a seller, you'll need:\n\n✅ Original property documents\n✅ Aadhaar and PAN Card\n✅ Encumbrance Certificate\n✅ Tax receipts\n✅ NOC from society (if flat)\n\nAre your documents ready?",
      options: [
        { label: "Yes, ready", nextStep: "document_verification" },
        { label: "What is Encumbrance Certificate?", nextStep: "ec_help" },
      ],
    },
    lawyer_help: {
      id: "lawyer_help",
      text: "⚖️ A lawyer helps with:\n\n• Drafting Sale Deed\n• Verifying property title\n• Checking for disputes\n• Calculating stamp duty\n\nStrongly recommended! Cost: ₹5,000-25,000",
      options: [
        { label: "I'll get a lawyer", nextStep: "document_verification" },
        { label: "Continue without lawyer", nextStep: "document_verification" },
      ],
    },
    ec_help: {
      id: "ec_help",
      text: "📄 Encumbrance Certificate (EC):\n\nProves the property has no loans or legal issues.\n\nGet it from:\n• Sub-Registrar office\n• Online (in some states)\n\nCost: ₹50-200\nTime: 3-7 days",
      options: [
        { label: "Got it, continue", nextStep: "document_verification" },
      ],
    },
    gift_docs: {
      id: "gift_docs",
      text: "📋 For Gift/Transfer:\n\n✅ Gift Deed (on stamp paper)\n✅ Donor & Donee Aadhaar\n✅ Original property documents\n✅ Relationship proof\n✅ Valuation certificate\n\nIs this between family members?",
      options: [
        { label: "Yes, family transfer", nextStep: "family_transfer" },
        { label: "No, not family", nextStep: "document_verification" },
      ],
    },
    family_transfer: {
      id: "family_transfer",
      text: "💡 Family transfers may have:\n\n• Reduced stamp duty (in some states)\n• Exemption from capital gains (for inheritance)\n• Simpler documentation\n\nCheck your state's specific rules!",
      options: [
        { label: "Continue to process", nextStep: "document_verification" },
      ],
    },
    document_verification: {
      id: "document_verification",
      text: "📍 Step 1: Document Verification\n\nBefore registration, verify:\n\n🔍 Title is clear (no disputes)\n🔍 Property tax is paid\n🔍 No pending loans\n🔍 Seller is actual owner\n\nHave you verified?",
      options: [
        { label: "Yes, all verified", nextStep: "stamp_duty" },
        { label: "How to verify?", nextStep: "verification_help" },
      ],
    },
    verification_help: {
      id: "verification_help",
      text: "💡 To verify property:\n\n1. Get EC from sub-registrar\n2. Check original documents\n3. Visit property in person\n4. Check with neighbors\n5. Verify with municipality\n\nNever skip verification!",
      options: [
        { label: "Understood, continue", nextStep: "stamp_duty" },
      ],
    },
    stamp_duty: {
      id: "stamp_duty",
      text: "📍 Step 2: Pay Stamp Duty\n\nStamp duty = Tax on property transaction\n\nRate varies by state (4-8% of property value)\n\nPayment methods:\n• e-Stamping (online)\n• Franking\n• Physical stamps\n\nReady to calculate?",
      options: [
        { label: "How to calculate?", nextStep: "stamp_calculation" },
        { label: "Already paid", nextStep: "book_appointment" },
      ],
    },
    stamp_calculation: {
      id: "stamp_calculation",
      text: "💰 Stamp Duty Calculation:\n\nProperty Value: ₹50 lakh\nStamp Duty (6%): ₹3 lakh\nRegistration Fee (1%): ₹50,000\n\nTotal: ₹3.5 lakh approx.\n\n⚠️ Rates vary by state and property type",
      options: [
        { label: "How to pay?", nextStep: "stamp_payment" },
      ],
    },
    stamp_payment: {
      id: "stamp_payment",
      text: "💳 To pay stamp duty:\n\n1. Visit SHCIL website (e-stamping)\n2. Or bank for franking\n3. Enter property details\n4. Make payment online\n5. Get e-stamp certificate\n\nPrint and bring to registration!",
      options: [
        { label: "Done, next step", nextStep: "book_appointment" },
      ],
    },
    book_appointment: {
      id: "book_appointment",
      text: "📍 Step 3: Book Registration Appointment\n\nVisit your state's registration portal:\n\n1. Select Sub-Registrar office\n2. Choose date and time\n3. Enter document details\n4. Get appointment slip\n\nBooked your slot?",
      options: [
        { label: "Yes, booked", nextStep: "registration_day" },
        { label: "How to book?", nextStep: "booking_help" },
      ],
    },
    booking_help: {
      id: "booking_help",
      text: "💻 To book appointment:\n\n1. Search '[Your State] property registration'\n2. Create account if new\n3. Fill property details\n4. Select office near property\n5. Pick available slot\n\nKeep 2-3 hours free for registration day.",
      options: [
        { label: "Got it, continue", nextStep: "registration_day" },
      ],
    },
    registration_day: {
      id: "registration_day",
      text: "📍 Step 4: Registration Day\n\nOn appointment day, bring:\n\n📎 All original documents\n📎 Stamp duty proof\n📎 Aadhaar (buyer, seller, witnesses)\n📎 Passport photos\n📎 Payment for registration fee\n\nReady for the process?",
      options: [
        { label: "Yes, what happens there?", nextStep: "at_office" },
      ],
    },
    at_office: {
      id: "at_office",
      text: "🏛️ At Sub-Registrar Office:\n\n1. Submit documents for checking\n2. Biometric (photo + fingerprint)\n3. Sign on document and system\n4. Witnesses sign too\n5. Pay registration fee\n6. Get acknowledgment\n\nRegistered document comes in 7-15 days.",
      options: [
        { label: "What happens after?", nextStep: "after_registration" },
      ],
    },
    after_registration: {
      id: "after_registration",
      text: "✅ After Registration:\n\n1. Collect registered document\n2. Update property records (mutation)\n3. Change electricity/water connection\n4. Update property tax name\n\n💡 Mutation is important - do it within 6 months!",
      options: [
        { label: "What is mutation?", nextStep: "mutation_help" },
        { label: "I understand, thank you!", nextStep: "complete" },
      ],
    },
    mutation_help: {
      id: "mutation_help",
      text: "📝 Mutation:\n\nChanges property ownership in government records.\n\nApply at:\n• Municipal Corporation\n• Tehsil office\n\nDocuments: Registered deed, ID proof, application form\n\nWithout mutation, future sale may have issues!",
      options: [
        { label: "Got it, thank you!", nextStep: "complete" },
      ],
    },
    ...commonSteps,
  },
};

export const rationCardFlow: ServiceFlow = {
  serviceId: "ration-card",
  serviceName: "Ration Card",
  steps: {
    welcome: {
      id: "welcome",
      text: "Namaste! 🙏 Welcome to the Ration Card guided demo.\n\nThis chatbot explains the steps, documents, and process in simple language. It does not submit any real application. In the actual government portal/office, you will follow these steps. What would you like to do?",
      options: [
        { label: "Apply for new card", nextStep: "new_card" },
        { label: "Update existing card", nextStep: "update_card" },
        { label: "Not now", nextStep: "goodbye" },
      ],
    },
    new_card: {
      id: "new_card",
      text: "For a new ration card, let me check your eligibility.\n\nDo you have any existing ration card in your name or your family?",
      options: [
        { label: "No, first time applying", nextStep: "card_type" },
        { label: "Yes, but need new one", nextStep: "why_new" },
      ],
    },
    why_new: {
      id: "why_new",
      text: "Why do you need a new card?\n\n(Note: Duplicate cards are not allowed)",
      options: [
        { label: "Marriage - new family", nextStep: "marriage_card" },
        { label: "Card is lost/damaged", nextStep: "duplicate_card" },
        { label: "Moving to new state", nextStep: "transfer_card" },
      ],
    },
    marriage_card: {
      id: "marriage_card",
      text: "After marriage, you can:\n\n1. Get name removed from parents' card\n2. Apply for new card in spouse's name\n3. Or add yourself to spouse's existing card\n\nWhich option suits you?",
      options: [
        { label: "New card as head", nextStep: "card_type" },
        { label: "Add to spouse's card", nextStep: "add_member" },
      ],
    },
    duplicate_card: {
      id: "duplicate_card",
      text: "For lost/damaged card:\n\n1. File FIR for lost card\n2. Apply for duplicate\n3. Pay duplicate fee (₹25-50)\n4. Same ration benefits continue\n\nWould you like to proceed?",
      options: [
        { label: "Yes, guide me", nextStep: "document_list" },
        { label: "I'll get FIR first", nextStep: "goodbye" },
      ],
    },
    transfer_card: {
      id: "transfer_card",
      text: "For interstate transfer:\n\n1. Surrender card in old state\n2. Get No Dues Certificate\n3. Apply fresh in new state\n4. Process may take 2-3 months\n\nHave you surrendered old card?",
      options: [
        { label: "Yes, surrendered", nextStep: "card_type" },
        { label: "No, how to surrender?", nextStep: "surrender_help" },
      ],
    },
    surrender_help: {
      id: "surrender_help",
      text: "To surrender old card:\n\n1. Visit old state's Food Office\n2. Submit surrender application\n3. Submit original card\n4. Get No Dues Certificate\n5. Takes 15-30 days",
      options: [
        { label: "Okay, I'll do this first", nextStep: "goodbye" },
      ],
    },
    update_card: {
      id: "update_card",
      text: "What would you like to update?",
      options: [
        { label: "Add family member", nextStep: "add_member" },
        { label: "Remove member", nextStep: "remove_member" },
        { label: "Change address", nextStep: "address_change" },
        { label: "Correct name/details", nextStep: "correction" },
      ],
    },
    add_member: {
      id: "add_member",
      text: "To add a family member:\n\n📋 Documents needed:\n✅ Existing ration card\n✅ Member's Aadhaar\n✅ Proof of relation (Birth cert/Marriage cert)\n✅ Address proof\n\nReady to proceed?",
      options: [
        { label: "Yes, continue", nextStep: "online_or_offline" },
        { label: "What for newborn?", nextStep: "newborn_add" },
      ],
    },
    newborn_add: {
      id: "newborn_add",
      text: "For adding newborn:\n\n1. Get birth certificate first\n2. Apply for child's Aadhaar\n3. Then apply for addition\n\n💡 Child can be added without Aadhaar initially, but link later for benefits.",
      options: [
        { label: "Got it, continue", nextStep: "online_or_offline" },
      ],
    },
    remove_member: {
      id: "remove_member",
      text: "Members can be removed for:\n\n• Death (submit death certificate)\n• Marriage (joining spouse's card)\n• Separation (dividing ration card)\n\nReason for removal?",
      options: [
        { label: "Death of member", nextStep: "death_removal" },
        { label: "Marriage", nextStep: "marriage_removal" },
        { label: "Other reason", nextStep: "online_or_offline" },
      ],
    },
    death_removal: {
      id: "death_removal",
      text: "To remove deceased member:\n\n1. Get death certificate\n2. Submit to Food Office\n3. Member removed from card\n4. Ration quantity adjusted\n\nProcess takes 7-15 days.",
      options: [
        { label: "Continue with application", nextStep: "online_or_offline" },
      ],
    },
    marriage_removal: {
      id: "marriage_removal",
      text: "After marriage:\n\n1. Get marriage certificate\n2. Apply for removal\n3. Person joins spouse's card\n\nBoth applications should be done together!",
      options: [
        { label: "Got it, continue", nextStep: "online_or_offline" },
      ],
    },
    address_change: {
      id: "address_change",
      text: "For address change:\n\n📋 Documents:\n✅ Current ration card\n✅ New address proof\n✅ Application form\n\n⚠️ Same district: Simple update\n⚠️ Different district: Transfer process",
      options: [
        { label: "Same district", nextStep: "online_or_offline" },
        { label: "Different district", nextStep: "district_transfer" },
      ],
    },
    district_transfer: {
      id: "district_transfer",
      text: "For district transfer:\n\n1. Apply for deletion in old district\n2. Get No Objection Certificate\n3. Apply for addition in new district\n4. Fair Price Shop changes\n\nProcess: 30-45 days",
      options: [
        { label: "Start the process", nextStep: "online_or_offline" },
      ],
    },
    correction: {
      id: "correction",
      text: "To correct details:\n\n1. Submit correction form\n2. Proof of correct detail (Aadhaar/Certificate)\n3. Explain reason for error\n\n⚠️ Match name with Aadhaar for easy verification.",
      options: [
        { label: "Continue to apply", nextStep: "online_or_offline" },
      ],
    },
    card_type: {
      id: "card_type",
      text: "Ration cards are categorized by income:\n\n🟡 AAY (Yellow) - Poorest families\n🟠 BPL (Orange) - Below Poverty Line\n🔵 APL (Blue/White) - Above Poverty Line\n\nWhat's your approximate annual family income?",
      options: [
        { label: "Below ₹15,000/year", nextStep: "aay_card" },
        { label: "₹15,000 - ₹1 lakh", nextStep: "bpl_card" },
        { label: "Above ₹1 lakh", nextStep: "apl_card" },
      ],
    },
    aay_card: {
      id: "aay_card",
      text: "AAY Card Benefits:\n\n🌾 35 kg food grains/month\n💰 ₹2/kg wheat, ₹3/kg rice\n🛢️ Subsidized kerosene\n\nYou're eligible for maximum benefits!",
      options: [
        { label: "Continue to apply", nextStep: "document_list" },
      ],
    },
    bpl_card: {
      id: "bpl_card",
      text: "BPL Card Benefits:\n\n🌾 25-35 kg food grains/month\n💰 Subsidized rates\n🏥 Health scheme eligibility\n\nGood benefits for your family!",
      options: [
        { label: "Continue to apply", nextStep: "document_list" },
      ],
    },
    apl_card: {
      id: "apl_card",
      text: "APL Card:\n\n🌾 15-25 kg food grains/month\n💰 Market rates or slight subsidy\n📋 Required for various ID proofs\n\nStill useful for address proof!",
      options: [
        { label: "Continue to apply", nextStep: "document_list" },
      ],
    },
    document_list: {
      id: "document_list",
      text: "📋 Documents for Ration Card:\n\n✅ Aadhaar of all family members\n✅ Address proof (any one)\n✅ Income certificate\n✅ Passport photos (head of family)\n✅ Bank account details\n\nDo you have these ready?",
      options: [
        { label: "Yes, all ready", nextStep: "online_or_offline" },
        { label: "Need income certificate", nextStep: "income_cert_help" },
      ],
    },
    income_cert_help: {
      id: "income_cert_help",
      text: "To get Income Certificate:\n\n1. Visit Tehsil/Taluk office\n2. Submit income proof (salary slip/self-declaration)\n3. Fee: ₹10-50\n4. Time: 7-15 days\n\nOr apply online through your state portal!",
      options: [
        { label: "Got it, continue", nextStep: "online_or_offline" },
      ],
    },
    online_or_offline: {
      id: "online_or_offline",
      text: "How would you like to apply?\n\n💻 Online: Faster, track status easily\n🏢 Offline: Visit Food & Civil Supplies office",
      options: [
        { label: "Apply Online", nextStep: "online_process" },
        { label: "Apply Offline", nextStep: "offline_process" },
      ],
    },
    online_process: {
      id: "online_process",
      text: "📍 Online Application Overview (on the portal):\n\nOn your state's PDS portal, you would typically:\n1. Register/login\n2. Choose 'Apply for Ration Card'\n3. You will be asked for family details\n4. Upload documents\n5. Submit and note the application number\n\nReady to learn the next part?",
      options: [
        { label: "Yes, continue", nextStep: "fill_form" },
        { label: "Which portal?", nextStep: "portal_info" },
      ],
    },
    portal_info: {
      id: "portal_info",
      text: "💻 Find your portal:\n\nSearch: '[Your State] ration card apply online'\n\nExamples:\n• Maharashtra: mahafood.gov.in\n• UP: fcs.up.gov.in\n• Delhi: nfs.delhi.gov.in\n\nAll states have online facility now!",
      options: [
        { label: "Found it, continue", nextStep: "fill_form" },
      ],
    },
    offline_process: {
      id: "offline_process",
      text: "📍 Offline Application:\n\n1. Visit nearest Food & Civil Supplies office\n2. Get application form\n3. Fill all details\n4. Attach document copies\n5. Submit with fee (₹5-10)\n6. Get acknowledgment slip\n\nVerification at home within 15 days.",
      options: [
        { label: "What happens after?", nextStep: "after_apply" },
      ],
    },
    fill_form: {
      id: "fill_form",
      text: "📝 Understanding the Application Details\n\nIn the actual portal, you will be asked for:\n1. Head of family details\n2. All family members\n3. Aadhaar for each member\n4. Current address (as per proof)\n5. Annual income\n6. Bank details for DBT\n\nThis demo explains what to expect; it doesn't submit any form here.",
      options: [
        { label: "Next step", nextStep: "after_apply" },
      ],
    },
    after_apply: {
      id: "after_apply",
      text: "📍 After Applying:\n\n1. Inspector visits home for verification\n2. Documents checked physically\n3. Family members may be asked questions\n4. Report sent to office\n5. Card issued if approved\n\nTimeline: 30-45 days",
      options: [
        { label: "How to track?", nextStep: "track_status" },
        { label: "What if rejected?", nextStep: "rejection_help" },
      ],
    },
    track_status: {
      id: "track_status",
      text: "📱 Track Your Application:\n\n1. Visit same portal\n2. Click 'Track Application'\n3. Enter application number\n4. Check status:\n   • Submitted\n   • Under Verification\n   • Approved\n   • Card Ready\n\nSMS/Call updates if mobile linked.",
      options: [
        { label: "Great, thank you!", nextStep: "complete" },
      ],
    },
    rejection_help: {
      id: "rejection_help",
      text: "If application rejected:\n\n1. Check rejection reason\n2. Common reasons:\n   • Incomplete documents\n   • Already have card\n   • Address mismatch\n3. Correct the issue\n4. Apply again\n\nYou can also appeal the decision!",
      options: [
        { label: "Understood, thank you!", nextStep: "complete" },
      ],
    },
    ...commonSteps,
  },
};

export const drivingLicenseFlow: ServiceFlow = {
  serviceId: "driving-license",
  serviceName: "Driving License",
  steps: {
    welcome: {
      id: "welcome",
      text: "Namaste! 🙏 Welcome to the Driving License guided demo.\n\nThis chatbot explains the steps, documents, and process in simple language. It does not submit any real application. In the actual government portal/office, you will follow these steps. What type of license do you need?",
      options: [
        { label: "Learner's License (New)", nextStep: "learner_license" },
        { label: "Permanent License", nextStep: "permanent_license" },
        { label: "Renewal", nextStep: "renewal" },
      ],
    },
    learner_license: {
      id: "learner_license",
      text: "Great! For Learner's License:\n\nAge Requirements:\n🛵 Geared 2-wheeler: 18 years\n🚗 Car: 18 years\n🛵 Non-geared (up to 50cc): 16 years\n\nHow old are you?",
      options: [
        { label: "16-17 years", nextStep: "minor_license" },
        { label: "18 years or older", nextStep: "learner_docs" },
      ],
    },
    minor_license: {
      id: "minor_license",
      text: "At 16-17 years, you can only get:\n\n🛵 Non-geared 2-wheeler license (up to 50cc)\n\nYou'll need:\n• Parent's consent letter\n• Parent's ID proof\n• Your age proof\n\nWant to continue?",
      options: [
        { label: "Yes, continue", nextStep: "learner_docs" },
        { label: "I'll wait till 18", nextStep: "goodbye" },
      ],
    },
    learner_docs: {
      id: "learner_docs",
      text: "📋 Documents for Learner's License:\n\n✅ Aadhaar Card\n✅ Age Proof (if Aadhaar doesn't show DOB)\n✅ Passport size photos\n✅ Medical certificate (Form 1A)\n✅ Address proof\n\nDo you have these?",
      options: [
        { label: "Yes, I have all", nextStep: "apply_ll" },
        { label: "What is Form 1A?", nextStep: "form1a_help" },
      ],
    },
    form1a_help: {
      id: "form1a_help",
      text: "📋 Form 1A - Medical Certificate:\n\nGet it from any registered doctor:\n• Eye test (vision check)\n• Color blindness test\n• General fitness\n\nCost: ₹50-200\nValid for: 1 month",
      options: [
        { label: "Got it, continue", nextStep: "apply_ll" },
      ],
    },
    apply_ll: {
      id: "apply_ll",
      text: "📍 Step 1: Online Application (on the portal)\n\nOn parivahan.gov.in, you would:\n1. Choose 'Learner's License' and your state\n2. You will be asked to provide details\n3. Upload documents\n4. Pay fee (₹150-200)\n5. Book a slot at the RTO\n\nShall we go over the test next?",
      options: [
        { label: "Yes, continue", nextStep: "ll_test" },
        { label: "Can I apply offline?", nextStep: "offline_ll" },
      ],
    },
    offline_ll: {
      id: "offline_ll",
      text: "🏢 Offline at RTO:\n\n1. Get Form 2 from RTO\n2. Fill and attach photos\n3. Submit with documents\n4. Pay fee\n5. Appear for test same/next day\n\n⚠️ Online is faster with less waiting!",
      options: [
        { label: "I'll apply online", nextStep: "ll_test" },
      ],
    },
    ll_test: {
      id: "ll_test",
      text: "📍 Step 2: Learner's License Test\n\nAt RTO on your slot:\n\n📝 Computer-based test\n❓ 15 questions on traffic rules\n✅ Need 9 correct to pass\n⏱️ 30 minutes time\n\nHow to prepare?",
      options: [
        { label: "Tell me how to prepare", nextStep: "ll_prep" },
        { label: "I know the rules", nextStep: "after_ll_test" },
      ],
    },
    ll_prep: {
      id: "ll_prep",
      text: "📚 Test Preparation:\n\n1. Download Parivahan app (has practice tests)\n2. Learn traffic signs\n3. Study road rules\n4. Practice mock tests online\n5. Know speed limits\n\n💡 Most questions are about signs and signals!",
      options: [
        { label: "Ready for test day", nextStep: "after_ll_test" },
      ],
    },
    after_ll_test: {
      id: "after_ll_test",
      text: "✅ After Passing Test:\n\n1. Learner's License issued immediately\n2. Valid for 6 months\n3. Can practice driving with L board\n4. Must have licensed driver alongside\n\n⚠️ After 30 days, apply for Permanent License!",
      options: [
        { label: "How to get Permanent License?", nextStep: "permanent_license" },
        { label: "Thank you, this helps!", nextStep: "complete" },
      ],
    },
    permanent_license: {
      id: "permanent_license",
      text: "For Permanent Driving License:\n\n✅ Must have Learner's License\n✅ Wait at least 30 days after LL\n✅ Apply before LL expires (6 months)\n\nDo you have a valid Learner's License?",
      options: [
        { label: "Yes, I have LL", nextStep: "dl_docs" },
        { label: "No, need LL first", nextStep: "learner_license" },
        { label: "My LL expired", nextStep: "ll_expired" },
      ],
    },
    ll_expired: {
      id: "ll_expired",
      text: "⚠️ If LL expired:\n\n1. Apply for new Learner's License\n2. Pass the test again\n3. Wait 30 days\n4. Then apply for Permanent\n\nNo shortcuts unfortunately!",
      options: [
        { label: "Okay, I'll apply for new LL", nextStep: "learner_license" },
      ],
    },
    dl_docs: {
      id: "dl_docs",
      text: "📋 Documents for Permanent License:\n\n✅ Learner's License\n✅ Aadhaar Card\n✅ Address proof\n✅ Passport photos\n✅ Driving school certificate (optional but helpful)\n\nReady to apply?",
      options: [
        { label: "Yes, guide me", nextStep: "apply_dl" },
        { label: "Should I join driving school?", nextStep: "driving_school" },
      ],
    },
    driving_school: {
      id: "driving_school",
      text: "🚗 Driving School Benefits:\n\n• Professional training\n• Certificate exempts from RTO test (some states)\n• Learn proper techniques\n• Insurance discount sometimes\n\nCost: ₹2,000-5,000 for full course",
      options: [
        { label: "I'll join school", nextStep: "apply_dl" },
        { label: "I can practice myself", nextStep: "apply_dl" },
      ],
    },
    apply_dl: {
      id: "apply_dl",
      text: "📍 Step 1: Apply for Permanent License (on the portal)\n\nOn parivahan.gov.in, you would:\n1. Select 'DL Services' → 'Apply for DL'\n2. Enter LL number\n3. You will be asked to provide application details\n4. Pay fee (₹200-500)\n5. Book driving test slot\n\nShall we continue to the driving test?",
      options: [
        { label: "Yes, continue", nextStep: "driving_test" },
        { label: "How to book slot?", nextStep: "slot_booking" },
      ],
    },
    slot_booking: {
      id: "slot_booking",
      text: "💻 Booking Test Slot:\n\n1. After payment, select 'Book Slot'\n2. Choose RTO office\n3. See available dates\n4. Pick time that suits you\n5. Get confirmation SMS\n\n⚠️ Reach RTO 30 mins early on test day!",
      options: [
        { label: "Got it, continue", nextStep: "driving_test" },
      ],
    },
    driving_test: {
      id: "driving_test",
      text: "📍 Step 2: Driving Test\n\nYou'll be tested on:\n\n🚗 For Car:\n• 8-figure driving\n• Parallel parking\n• Slope driving\n• Reverse\n\n🛵 For 2-wheeler:\n• 8-figure\n• Balance at slow speed\n\nNervous about test?",
      options: [
        { label: "Yes, give me tips!", nextStep: "test_tips" },
        { label: "I'm confident", nextStep: "after_dl_test" },
      ],
    },
    test_tips: {
      id: "test_tips",
      text: "💡 Driving Test Tips:\n\n1. Practice the 8 figure multiple times\n2. Stay calm, don't rush\n3. Use indicators before turning\n4. Check mirrors before moving\n5. Wear comfortable clothes\n6. Carry all documents\n\nYou got this! 💪",
      options: [
        { label: "Thanks! What if I fail?", nextStep: "fail_info" },
        { label: "Ready for test", nextStep: "after_dl_test" },
      ],
    },
    fail_info: {
      id: "fail_info",
      text: "If you fail the test:\n\n1. Don't worry, it's common!\n2. Can rebook after 7 days\n3. Practice weak areas\n4. Pay retest fee (₹50-100)\n5. Limited attempts, but enough chances!\n\nMost people pass on 2nd try.",
      options: [
        { label: "Okay, I'll prepare well", nextStep: "after_dl_test" },
      ],
    },
    after_dl_test: {
      id: "after_dl_test",
      text: "✅ After Passing Test:\n\n1. DL issued at RTO or mailed home\n2. Check status on parivahan.gov.in\n3. Receive in 15-30 days\n4. Temporary DL valid till then\n\n🎉 Congratulations, you can drive legally now!",
      options: [
        { label: "How to track status?", nextStep: "track_dl" },
        { label: "Thank you so much!", nextStep: "complete" },
      ],
    },
    track_dl: {
      id: "track_dl",
      text: "📱 Track Your License:\n\n1. Visit parivahan.gov.in\n2. Enter application number\n3. Check status:\n   • Processing\n   • Printed\n   • Dispatched\n   • Delivered\n\nOr use mParivahan app for updates!",
      options: [
        { label: "Great, thank you!", nextStep: "complete" },
      ],
    },
    renewal: {
      id: "renewal",
      text: "For DL Renewal:\n\n📅 Apply within 1 year before/after expiry\n💰 Fee: ₹200-500\n📋 No test required (if less than 1 year after expiry)\n\nIs your license still valid?",
      options: [
        { label: "Yes, within 1 year of expiry", nextStep: "renewal_process" },
        { label: "Expired more than 1 year ago", nextStep: "expired_renewal" },
      ],
    },
    renewal_process: {
      id: "renewal_process",
      text: "📍 Renewal Steps:\n\n1. Visit parivahan.gov.in\n2. Select 'DL Renewal'\n3. Enter DL number\n4. Update address if needed\n5. Pay fee online\n6. Get medical certificate if over 40\n\nNew DL mailed in 15 days!",
      options: [
        { label: "Simple! Thank you", nextStep: "complete" },
        { label: "Do I need medical test?", nextStep: "renewal_medical" },
      ],
    },
    renewal_medical: {
      id: "renewal_medical",
      text: "Medical for Renewal:\n\n👤 Below 40: Not required\n👤 40-50: Form 1A (basic medical)\n👤 Above 50: Form 1 + 1A (detailed medical)\n\nGet certificate from registered doctor before applying.",
      options: [
        { label: "Got it, thanks!", nextStep: "complete" },
      ],
    },
    expired_renewal: {
      id: "expired_renewal",
      text: "⚠️ If expired more than 1 year:\n\n1. Retest may be required\n2. Higher fee applies\n3. Some states: Fresh license needed if > 5 years\n\nVisit RTO for exact requirements in your state.",
      options: [
        { label: "I'll check with RTO", nextStep: "complete" },
      ],
    },
    ...commonSteps,
  },
};

export const serviceFlows: Record<string, ServiceFlow> = {
  "income-certificate": incomeCertificateFlow,
  "birth-certificate": birthCertificateFlow,
  "scholarship": scholarshipFlow,
  "property-registration": propertyRegistrationFlow,
  "ration-card": rationCardFlow,
  "driving-license": drivingLicenseFlow,
};

export const getServiceFlow = (serviceId: string): ServiceFlow | undefined => {
  return serviceFlows[serviceId];
};
