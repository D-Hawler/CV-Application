// import { useState } from 'react';

import ContactInformation from './components/ContactInformation';
import EducationInformation from './components/EducationInformation';
import WorkExperienceInformation from './components/WorkExperienceInformation';
import { Button } from './components/Button';

import './App.css';





function Section({ children }) {
  return <section>{ children }</section>;
};




function App() {
  return <main>
    <Section>
      <ContactInformation className={'generalInformation'} />
      <EducationInformation className={'educationalExperience'} />
    </Section>
    <Section>
      <WorkExperienceInformation className={'practicalExperience'} />
    </Section>
    <Button description={`Save's all`} />
  </main>
};

export default App;
