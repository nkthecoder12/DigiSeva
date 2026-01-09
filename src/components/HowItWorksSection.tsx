import { MessageCircle, ClipboardList, CheckCircle, Download } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Start the Chatbot",
    description: "Click on the chatbot icon and tell us what service you need help with.",
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "Answer Simple Questions",
    description: "The assistant asks easy questions to understand your requirements.",
  },
  {
    icon: CheckCircle,
    number: "03",
    title: "Get Step-by-Step Guidance",
    description: "Receive clear instructions on documents needed and how to proceed.",
  },
  {
    icon: Download,
    number: "04",
    title: "Complete Your Application",
    description: "Follow the guided process to submit your application successfully.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gov-blue/10 text-gov-blue text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-display-sm md:text-4xl font-bold text-foreground mb-4">
            Simple Steps to Get Help
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our intelligent chatbot guides you through every step, making government services accessible to everyone.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-border -translate-x-1/2 z-0" />
                )}
                
                <div className="relative z-10 text-center">
                  {/* Icon container */}
                  <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-subtle border border-border flex items-center justify-center shadow-card">
                    <step.icon className="w-10 h-10 text-primary" />
                  </div>
                  
                  {/* Step number */}
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-3">
                    Step {step.number}
                  </span>
                  
                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
