import { Card, CardContent } from "@/components/ui/card";
import { Bot, Eye, Brain, MessageSquare, Atom, Network } from "lucide-react";

export function ResearchSection() {
  const researchAreas = [
    {
      icon: Bot,
      title: "Robotics & Automation",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      description: "Developing autonomous robotic systems with advanced manipulation capabilities, human-robot interaction, and adaptive learning algorithms for industrial and service applications."
    },
    {
      icon: Brain,
      title: "Machine Learning",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      description: "Novel deep learning architectures, reinforcement learning, and federated learning systems for distributed intelligence and privacy-preserving applications."
    },
    {
      icon: Atom,
      title: "Quantum Computing",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      description: "Exploring quantum algorithms, quantum machine learning, and hybrid classical-quantum systems for optimization and cryptographic applications."
    },
    {
      icon: Network,
      title: "IoT & Edge Computing",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      description: "Developing efficient edge AI solutions, sensor networks, and distributed computing architectures for smart cities and industrial IoT applications."
    }
  ];

  return (
    <section id="research" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-navy-900 dark:text-white mb-4">
            Research Areas
          </h2>
          <div className="w-24 h-1 bg-navy-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Our research spans multiple domains, pushing the boundaries of what's possible in intelligent systems.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <Card 
                key={index} 
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border-0"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={area.image} 
                    alt={area.title} 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <IconComponent className="text-2xl text-navy-600 dark:text-navy-400 mr-3 h-6 w-6" />
                    <h3 className="text-xl font-semibold text-navy-800 dark:text-navy-300">
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
