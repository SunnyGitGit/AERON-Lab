import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, GraduationCap, Calendar, BookOpen } from "lucide-react";

export function PublicationsSection() {
  const publications = [
    {
      title: "Adaptive Neural Networks for Real-Time Object Detection in Dynamic Environments",
      authors: "S. Chen, M. Rodriguez, E. Zhang, D. Kim",
      journal: "IEEE Transactions on Pattern Analysis and Machine Intelligence",
      year: "2024",
      category: "Computer Vision",
      categoryColor: "bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
    },
    {
      title: "Federated Learning for Privacy-Preserving Healthcare AI Systems",
      authors: "L. Park, S. Chen, A. Silva, J. Wilson",
      journal: "Nature Machine Intelligence",
      year: "2024",
      category: "Machine Learning",
      categoryColor: "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
    },
    {
      title: "Quantum-Enhanced Optimization for Large-Scale Robotics Path Planning",
      authors: "E. Zhang, D. Kim, S. Chen, L. Park",
      journal: "Science Robotics",
      year: "2023",
      category: "Robotics",
      categoryColor: "bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200"
    },
    {
      title: "Edge Intelligence: Distributed AI for IoT Applications",
      authors: "J. Wilson, A. Silva, M. Rodriguez, S. Chen",
      journal: "ACM Computing Surveys",
      year: "2023",
      category: "IoT",
      categoryColor: "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200"
    }
  ];

  return (
    <section id="publications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-navy-900 dark:text-white mb-4">
            Publications
          </h2>
          <div className="w-24 h-1 bg-navy-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Our latest research contributions and scientific publications.
          </p>
        </div>
        
        <div className="space-y-6">
          {publications.map((pub, index) => (
            <Card 
              key={index} 
              className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-0"
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-navy-800 dark:text-navy-300 mb-2">
                      {pub.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-3">
                      <span className="font-medium">Authors:</span> {pub.authors}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                      <span className="flex items-center">
                        <BookOpen className="mr-1 h-4 w-4" />
                        {pub.journal}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-4 w-4" />
                        {pub.year}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs ${pub.categoryColor}`}>
                        {pub.category}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6 flex space-x-2">
                    <Button 
                      size="sm"
                      className="bg-navy-600 text-white hover:bg-navy-700"
                    >
                      <FileText className="mr-1 h-4 w-4" />
                      PDF
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-navy-600 text-navy-600 dark:text-navy-400 hover:bg-navy-600 hover:text-white"
                    >
                      <ExternalLink className="mr-1 h-4 w-4" />
                      DOI
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-navy-600 text-navy-600 dark:text-navy-400 hover:bg-navy-600 hover:text-white"
          >
            <GraduationCap className="mr-2 h-5 w-5" />
            View All Publications
          </Button>
        </div>
      </div>
    </section>
  );
}
