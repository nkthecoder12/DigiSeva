import { FileText, GraduationCap, Baby, Building2, CreditCard, Car, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: "income-certificate",
    icon: FileText,
    title: "Income Certificate",
    description: "Apply for income certificate online with guided assistance",
    category: "Revenue Services",
  },
  {
    id: "birth-certificate",
    icon: Baby,
    title: "Birth Certificate",
    description: "Register birth and get certificate delivered to your doorstep",
    category: "Civil Registration",
  },
  {
    id: "scholarship",
    icon: GraduationCap,
    title: "Scholarship Application",
    description: "Apply for various government scholarships with ease",
    category: "Education",
  },
  {
    id: "property-registration",
    icon: Building2,
    title: "Property Registration",
    description: "Complete property registration process online",
    category: "Land Records",
  },
  {
    id: "ration-card",
    icon: CreditCard,
    title: "Ration Card",
    description: "Apply or update your ration card details",
    category: "Food & Civil Supplies",
  },
  {
    id: "driving-license",
    icon: Car,
    title: "Driving License",
    description: "Apply for learner's or permanent driving license",
    category: "Transport",
  },
];

const ServicesSection = () => {
  const navigate = useNavigate();

  const handleServiceClick = (serviceId: string) => {
    navigate(`/service/${serviceId}`);
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-display-sm md:text-4xl font-bold text-foreground mb-4">
            Popular Government Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Access essential government services with step-by-step guidance. No more confusion or multiple visits to offices.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.id}
              onClick={() => handleServiceClick(service.id)}
              className="group cursor-pointer border-border hover:border-primary/30 transition-all duration-300 hover:shadow-soft overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                {/* Hover indicator */}
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    Start Application <ArrowRight className="w-4 h-4" />
                  </span>
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View all 100+ services
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
