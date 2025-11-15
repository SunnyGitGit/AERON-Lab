import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PeopleSection() {
  const pi = {
    name: "Dr. Sarah Chen",
    role: "Professor & Lab Director",
    description: "Ph.D. Computer Science, MIT. Leading expert in AI and robotics with 15+ years of research experience.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
  };

  const phdStudents = [
    {
      name: "Michael Rodriguez",
      role: "PhD Student, Year 4",
      focus: "Computer Vision & Deep Learning",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
    },
    {
      name: "Emily Zhang",
      role: "PhD Student, Year 3",
      focus: "Robotics & Human-Robot Interaction",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
    },
    {
      name: "David Kim",
      role: "PhD Student, Year 2",
      focus: "Machine Learning & NLP",
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200",
    },
  ];

  const associates = [
    {
      name: "Dr. Lisa Park",
      role: "Postdoc",
      focus: "Quantum ML",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
    {
      name: "James Wilson",
      role: "Research Scientist",
      focus: "IoT Systems",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
    {
      name: "Dr. Anna Silva",
      role: "Postdoc",
      focus: "Edge AI",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
    {
      name: "Alex Thompson",
      role: "Lab Manager",
      focus: "Operations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
  ];

  return (
    <section id="people" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-navy-900 dark:text-white mb-4">
            Our Team
          </h2>
          <div className="w-24 h-1 bg-navy-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Meet the brilliant minds driving innovation at AERON Lab.
          </p>
        </div>

        {/* Principal Investigator */}
        <div className="mb-16">
          <h3 className="text-2xl font-montserrat font-semibold text-navy-800 dark:text-navy-300 mb-8 text-center">
            Principal Investigator
          </h3>
          <div className="flex justify-center">
            <Card className="bg-white dark:bg-slate-700 rounded-2xl shadow-lg p-8 max-w-md text-center border-0">
              <img 
                src={pi.image} 
                alt={pi.name} 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h4 className="text-xl font-semibold text-navy-800 dark:text-navy-300 mb-2">
                {pi.name}
              </h4>
              <p className="text-navy-600 dark:text-navy-400 mb-3">{pi.role}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                {pi.description}
              </p>
              <div className="flex justify-center space-x-4">
                <Button variant="ghost" size="icon">
                  <Linkedin className="h-5 w-5 text-slate-600 hover:text-navy-600 dark:text-slate-400 dark:hover:text-navy-400" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Mail className="h-5 w-5 text-slate-600 hover:text-navy-600 dark:text-slate-400 dark:hover:text-navy-400" />
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* PhD Students */}
        <div className="mb-16">
          <h3 className="text-2xl font-montserrat font-semibold text-navy-800 dark:text-navy-300 mb-8 text-center">
            PhD Students
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {phdStudents.map((student, index) => (
              <Card 
                key={index} 
                className="bg-white dark:bg-slate-700 rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300 border-0"
              >
                <img 
                  src={student.image} 
                  alt={student.name} 
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-lg font-semibold text-navy-800 dark:text-navy-300 mb-2">
                  {student.name}
                </h4>
                <p className="text-navy-600 dark:text-navy-400 mb-2">{student.role}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{student.focus}</p>
                <div className="flex justify-center space-x-3">
                  <Button variant="ghost" size="icon">
                    <Linkedin className="h-4 w-4 text-slate-600 hover:text-navy-600 dark:text-slate-400 dark:hover:text-navy-400" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Github className="h-4 w-4 text-slate-600 hover:text-navy-600 dark:text-slate-400 dark:hover:text-navy-400" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Research Associates */}
        <div>
          <h3 className="text-2xl font-montserrat font-semibold text-navy-800 dark:text-navy-300 mb-8 text-center">
            Research Associates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {associates.map((associate, index) => (
              <Card 
                key={index} 
                className="bg-white dark:bg-slate-700 rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border-0"
              >
                <img 
                  src={associate.image} 
                  alt={associate.name} 
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                />
                <h4 className="text-md font-semibold text-navy-800 dark:text-navy-300 mb-1">
                  {associate.name}
                </h4>
                <p className="text-sm text-navy-600 dark:text-navy-400 mb-1">{associate.role}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{associate.focus}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
