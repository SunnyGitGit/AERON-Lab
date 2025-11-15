import { Card, CardContent } from "@/components/ui/card";
import { Bot, Eye, Brain, MessageSquare, Atom, Network } from "lucide-react";

export function AboutSection() {
  const researchAreas = [
    {
      icon: Bot,
      title: "Advance Network Intelligence:",
      description: "Develop scalable architectures for distributed robotic(unmanned) systems that enable real-time coordination, resilience, and self-organization across heterogeneous platforms."
    },
    {
      icon: Brain,
      title: "Evolve Autonomous Behaviors:",
      description: "Develop machine learning algorithms to cultivate adaptive, self-improving robotic agents capable of being fault-resilient in unpredictable and dynamic condition."
    },
    {
      icon: Atom,
      title: "Revolutionize Swarm Robotics:",
      description: "Engineer cooperative strategies for fleets of unmanned vehicles – land, air, and sea – that perform complex missions with minimal human intervention."
    },
    {
      icon: Network,
      title: "Innovative Communication Protocols:",
      description: "Develop robust, low-latency, and secure communication frameworks that empower autonomous agents/systems to interact intelligently and efficiently."
    },
    {
      icon: Network,
      title: "Bridge AI and Systems Engineering:",
      description: "      Integrate cutting-edge AI with IoT systems, sensor networks, and edge computing to create holistic, robotic ecosystems."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-navy-900 dark:text-white mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-navy-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-montserrat font-semibold text-navy-800 dark:text-navy-300 mb-6">
              Vision of AERON Lab
            </h3>
            <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
              At AERON Lab, we envision a future where intelligent machines operate seamlessly, adapt dynamically, and collaborate autonomously across complex, unforeseen environments.
            </p>
            <p className="text-lg text-slate-700 dark:text-slate-300 mb-8 leading-relaxed">
              Our mission is to advance the transformative technologies at the multidisciplinary of AI, swarm robotics,  and networked communications, driving the next generation of unmanned systems and autonomous agents.
            </p>

            {/* <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-navy-600 dark:text-navy-400">50+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Publications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-navy-600 dark:text-navy-400">25+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Researchers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-navy-600 dark:text-navy-400">15+</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-navy-600 dark:text-navy-400">6</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Years</div>
            </div>
          </div> */}
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Research team collaboration"
              className="rounded-2xl shadow-2xl w-full object-cover h-96" />
            <div className="absolute inset-0 bg-navy-600 opacity-10 rounded-2xl"></div>
          </div>
        </div>
      </div>

        <div className="text-center mb-16">
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            We aim to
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

        <div className="text-center mb-16">
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Through interdisciplinary collaboration and visionary research, AERON Lab strives to redefine autonomy – not as a static capability, but as living, evolving intelligence embedded in the areas of robotic networks.
          </p>
        </div>

    </section>
  );
}
