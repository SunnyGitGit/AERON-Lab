import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function JoinUsSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    message: ""
  });

  const contactMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you soon.",
      });
      setFormData({ name: "", email: "", position: "", message: "" });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to send message",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const opportunities = [
    {
      title: "PhD Positions",
      description: "Full funding available for exceptional candidates in AI, robotics, and computer vision."
    },
    {
      title: "Postdoctoral Fellowships",
      description: "Competitive fellowships for recent PhD graduates with strong publication records."
    },
    {
      title: "Research Internships",
      description: "Summer and semester-long internships for undergraduate and master's students."
    }
  ];

  return (
    <section id="join" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-navy-900 dark:text-white mb-4">
            Join Our Team
          </h2>
          <div className="w-24 h-1 bg-navy-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Are you passionate about pushing the boundaries of AI and robotics? We're always looking for talented researchers to join our team.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Opportunities */}
          <div>
            <h3 className="text-2xl font-montserrat font-semibold text-navy-800 dark:text-navy-300 mb-6">
              Current Opportunities
            </h3>
            <div className="space-y-4">
              {opportunities.map((opportunity, index) => (
                <Card key={index} className="bg-white dark:bg-slate-700 border-0">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-navy-800 dark:text-navy-300 mb-2">
                      {opportunity.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      {opportunity.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-montserrat font-semibold text-navy-800 dark:text-navy-300 mb-6">
              Get in Touch
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="mt-1"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter your email address"
                  className="mt-1"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="position" className="text-slate-700 dark:text-slate-300">
                  Position of Interest
                </Label>
                <Select onValueChange={(value) => setFormData({ ...formData, position: value })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a position" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="phd">PhD Student</SelectItem>
                    <SelectItem value="postdoc">Postdoctoral Fellow</SelectItem>
                    <SelectItem value="intern">Research Intern</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message" className="text-slate-700 dark:text-slate-300">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your background and interests..."
                  rows={4}
                  className="mt-1"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-navy-600 hover:bg-navy-700 text-white"
                disabled={contactMutation.isPending}
              >
                <Send className="mr-2 h-4 w-4" />
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
            
            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-600">
              <h4 className="font-semibold text-navy-800 dark:text-navy-300 mb-4">
                Direct Contact
              </h4>
              <div className="space-y-2 text-sm">
                <p className="flex items-center text-slate-600 dark:text-slate-400">
                  <Mail className="mr-3 h-4 w-4 text-navy-600 dark:text-navy-400" />
                  aeronlab@university.edu
                </p>
                <p className="flex items-center text-slate-600 dark:text-slate-400">
                  <Phone className="mr-3 h-4 w-4 text-navy-600 dark:text-navy-400" />
                  +1 (555) 123-4567
                </p>
                <p className="flex items-center text-slate-600 dark:text-slate-400">
                  <MapPin className="mr-3 h-4 w-4 text-navy-600 dark:text-navy-400" />
                  Engineering Building, Room 402
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
