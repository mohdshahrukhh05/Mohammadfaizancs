
import React, { useState, useCallback } from 'react';
import type { ServiceRequest, RequestStatus } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';
import ServiceRequestForm from './components/ServiceRequestForm';
import StatusChecker from './components/StatusChecker';
import Footer from './components/Footer';
import AiChatbot from './components/AiChatbot';

const App: React.FC = () => {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [activeSection, setActiveSection] = useState<string>('home');

  const addRequest = useCallback((request: Omit<ServiceRequest, 'id' | 'status' | 'submittedAt'>) => {
    const newRequest: ServiceRequest = {
      ...request,
      id: `MFJSK-${Date.now()}`,
      // Randomly assign a status for demonstration
      status: ['Pending', 'In Progress', 'Action Required'][Math.floor(Math.random() * 3)] as RequestStatus,
      submittedAt: new Date(),
    };
    setRequests(prevRequests => [...prevRequests, newRequest]);
    return newRequest;
  }, []);

  const getRequestById = useCallback((id: string): ServiceRequest | undefined => {
    return requests.find(req => req.id.toLowerCase() === id.toLowerCase());
  }, [requests]);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <div className="bg-gray-50 font-sans text-gray-800">
      <Header onNavClick={handleNavClick} />
      <main>
        <div id="home">
          <Hero onCTAClick={() => handleNavClick('request-service')} />
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="team">
          <Team />
        </div>
        <div id="request-service">
          <ServiceRequestForm addRequest={addRequest} />
        </div>
        <div id="status-checker">
          <StatusChecker getRequestById={getRequestById} />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
      <Footer />
      <AiChatbot />
    </div>
  );
};

export default App;
