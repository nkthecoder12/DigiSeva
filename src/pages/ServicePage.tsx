import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Baby, GraduationCap, Building2, CreditCard, Car, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ServiceChatbot from "@/components/ServiceChatbot";
import { getServiceFlow } from "@/data/chatbotFlows";
import DemoApplicationForm from "@/components/DemoApplicationForm";

const serviceData: Record<string, {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  category: string;
  processingTime: string;
  fee: string;
  documents: string[];
  steps: string[];
}> = {
  "income-certificate": {
    icon: FileText,
    title: "Income Certificate",
    description: "An Income Certificate is an official document issued by the government that certifies the annual income of an individual or their family. It is essential for availing various government schemes, scholarships, and subsidies.",
    category: "Revenue Services",
    processingTime: "7-15 working days",
    fee: "₹10-50",
    documents: [
      "Aadhaar Card (original + photocopy)",
      "Address Proof (Ration Card/Electricity Bill)",
      "Income Proof (Salary Slip/Bank Statement)",
      "Passport size photograph",
      "Self-declaration form"
    ],
    steps: [
      "Gather all required documents",
      "Visit the state portal or CSC center",
      "Fill the application form carefully",
      "Upload/submit documents",
      "Pay the processing fee",
      "Track your application status"
    ]
  },
  "birth-certificate": {
    icon: Baby,
    title: "Birth Certificate",
    description: "A Birth Certificate is a vital document that officially records the birth of a child. It is mandatory for school admission, passport application, and proving citizenship. Registration within 21 days is free.",
    category: "Civil Registration",
    processingTime: "7-15 working days",
    fee: "Free (within 21 days) / ₹50-100 (late)",
    documents: [
      "Hospital Discharge Summary",
      "Both parents' Aadhaar cards",
      "Marriage Certificate",
      "Proof of Address",
      "Passport size photographs"
    ],
    steps: [
      "Collect hospital discharge documents",
      "Visit your state's CRS portal",
      "Fill birth registration form",
      "Upload all required documents",
      "Submit for verification",
      "Collect certificate from office or download"
    ]
  },
  "scholarship": {
    icon: GraduationCap,
    title: "Scholarship Application",
    description: "Government scholarships provide financial assistance to students from economically weaker sections. Various schemes are available for different education levels, from school to postgraduate studies.",
    category: "Education",
    processingTime: "2-6 months",
    fee: "Free",
    documents: [
      "Aadhaar Card",
      "Income Certificate (family income proof)",
      "Caste Certificate (if applicable)",
      "Previous year marksheet",
      "Bank account details (in student's name)",
      "Passport size photograph"
    ],
    steps: [
      "Check eligibility for various schemes",
      "Register on National Scholarship Portal",
      "Complete your profile",
      "Fill application form",
      "Upload documents",
      "Submit for institute verification"
    ]
  },
  "property-registration": {
    icon: Building2,
    title: "Property Registration",
    description: "Property Registration is the legal process of recording the transfer of property ownership. It provides legal validity to the transaction and protects the rights of both buyer and seller.",
    category: "Land Records",
    processingTime: "1-7 working days",
    fee: "Stamp Duty (4-8%) + Registration (1%)",
    documents: [
      "Sale Deed (prepared by lawyer)",
      "Aadhaar and PAN Card of both parties",
      "Encumbrance Certificate",
      "Property tax receipts",
      "Passport size photographs",
      "Two witnesses with ID proof"
    ],
    steps: [
      "Verify property title and documents",
      "Calculate and pay stamp duty",
      "Book appointment at Sub-Registrar office",
      "Prepare sale deed",
      "Complete biometric registration",
      "Collect registered document"
    ]
  },
  "ration-card": {
    icon: CreditCard,
    title: "Ration Card",
    description: "A Ration Card is an official document that enables eligible families to purchase subsidized food grains from Fair Price Shops. It also serves as an important identity and address proof document.",
    category: "Food & Civil Supplies",
    processingTime: "30-45 days",
    fee: "₹5-10",
    documents: [
      "Aadhaar Card of all family members",
      "Address proof",
      "Income Certificate",
      "Passport size photographs",
      "Bank account details"
    ],
    steps: [
      "Check your card type eligibility",
      "Visit state PDS portal or Food Office",
      "Fill application form",
      "Submit required documents",
      "Wait for home verification",
      "Collect card after approval"
    ]
  },
  "driving-license": {
    icon: Car,
    title: "Driving License",
    description: "A Driving License is a legal document that permits an individual to operate a motor vehicle. The process involves obtaining a Learner's License first, followed by a driving test for the Permanent License.",
    category: "Transport",
    processingTime: "7-30 days",
    fee: "₹200-500",
    documents: [
      "Aadhaar Card",
      "Age Proof (if needed)",
      "Address Proof",
      "Passport size photographs",
      "Medical Certificate (Form 1A)",
      "Learner's License (for permanent DL)"
    ],
    steps: [
      "Get medical certificate from doctor",
      "Apply on Parivahan portal",
      "Book slot at RTO",
      "Pass computer-based test (for LL)",
      "Practice driving for 30 days",
      "Pass driving test (for DL)"
    ]
  }
};

const ServicePage = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

  const service = serviceId ? serviceData[serviceId] : null;
  const serviceFlow = serviceId ? getServiceFlow(serviceId) : null;

  if (!service || !serviceFlow) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h1>
          <Button onClick={() => navigate("/")}>Go Back Home</Button>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">{service.title}</h1>
                <p className="text-xs text-muted-foreground">{service.category}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pb-24">
        {/* Hero Section */}
        <section className="mb-8">
          <div className="bg-gradient-subtle rounded-2xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <Button
                  size="lg"
                  className="rounded-xl font-semibold"
                  onClick={() => {
                    // Chatbot will auto-open, but ensure it's visible
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Start Guided Application
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Info Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Processing Time</p>
                <p className="font-semibold text-foreground">{service.processingTime}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Application Fee</p>
                <p className="font-semibold text-foreground">{service.fee}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Documents Required</p>
                <p className="font-semibold text-foreground">{service.documents.length} items</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Demo Application Form */}
        <section className="mb-8">
          <h3 className="text-xl font-bold text-foreground mb-4">Try the demo form</h3>
          <DemoApplicationForm title={`${service.title} - Demo Application Form`} />
        </section>

        {/* Documents Required */}
        <section className="mb-8">
          <h3 className="text-xl font-bold text-foreground mb-4">Documents Required</h3>
          <Card>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {service.documents.map((doc, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-foreground">{doc}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Process Steps */}
        <section className="mb-8">
          <h3 className="text-xl font-bold text-foreground mb-4">Application Process</h3>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {service.steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-primary">{index + 1}</span>
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-foreground">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/5 rounded-2xl p-6 text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">Need Help?</h3>
          <p className="text-muted-foreground mb-4">
            Our chatbot assistant is here to guide you through every step. Click the chat icon to get started!
          </p>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
          >
            View All Services
          </Button>
        </section>
      </main>

      {/* Service-specific Chatbot */}
      <ServiceChatbot serviceFlow={serviceFlow} autoOpen={true} />
    </div>
  );
};

export default ServicePage;
