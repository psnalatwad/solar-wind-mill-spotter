
import React from 'react';
import NavBar from '@/components/NavBar';
import { Wind, CloudSun, Map, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">About WindTracker</h1>
          
          <div className="prose prose-blue max-w-none">
            <p className="text-lg text-muted-foreground mb-6">
              WindTracker is a comprehensive platform for mapping and monitoring solar windmill installations 
              in local communities. Our mission is to promote renewable energy awareness and facilitate 
              better planning and management of renewable energy resources.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-sm">
                <Wind className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Track Energy Production</h3>
                <p>Monitor real-time and historical energy production data from windmill installations across various regions.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-sm">
                <MapPin className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Locate Installations</h3>
                <p>Easily find and explore details about windmill installations in your local area or any region of interest.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-sm">
                <Map className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Interactive Mapping</h3>
                <p>Visualize windmill locations, capacity, and status with our interactive mapping tools.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 bg-card rounded-lg shadow-sm">
                <CloudSun className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Environmental Impact</h3>
                <p>Understand the environmental benefits of renewable energy installations in your community.</p>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mt-10 mb-4">Our Purpose</h2>
            <p className="mb-4">
              WindTracker was developed to address the growing need for transparent, accessible information about 
              renewable energy infrastructure. As communities transition to sustainable energy sources, 
              understanding the location and impact of installations becomes increasingly important.
            </p>
            
            <p className="mb-4">
              Our platform serves multiple stakeholders:
            </p>
            
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>
                <strong>Community Members</strong> - Discover renewable energy projects in your neighborhood 
                and understand their contribution to sustainable energy goals.
              </li>
              <li>
                <strong>Energy Planners</strong> - Analyze the distribution of existing installations to optimize 
                the placement of new projects.
              </li>
              <li>
                <strong>Educators</strong> - Access real-world data for teaching about renewable energy and its implementation.
              </li>
              <li>
                <strong>Researchers</strong> - Utilize comprehensive data sets to study patterns and effectiveness 
                of renewable energy deployment.
              </li>
            </ul>
            
            <p>
              We are committed to promoting renewable energy adoption by making data accessible, understandable, 
              and actionable for everyone interested in contributing to a sustainable future.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
