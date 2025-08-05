import { useState } from 'react';

import ContactInformation from './components/ContactInformation';
import EducationInformation from './components/EducationInformation';
import WorkExperienceInformation from './components/WorkExperienceInformation';
import { Button } from './components/Button';

import './App.css';

function Section({ children }) {
  return <section>{ children }</section>;
};

function App() {
  const [isAllReadOnly, setIsAllReadOnly] = useState(false);

  const handleLockInputs = () => {
    setIsAllReadOnly(prev => !prev);
  };

  return <main>
    <Section>
      <ContactInformation className={'generalInformation'} locked={isAllReadOnly} />
      <EducationInformation className={'educationalExperience'} locked={isAllReadOnly} />
    </Section>
    <Section>
      <WorkExperienceInformation className={'practicalExperience'} locked={isAllReadOnly} />
    </Section>
    <Button description={isAllReadOnly ? `Edit's all` : `Save's all`} fun={handleLockInputs} />
  </main>
};


export default App;
