import { useState } from 'react';
import './App.css';





function Section({ children }) {
  return <section>{ children }</section>;
};


















function ContactInformation({ className }) {
  const [isReadOnly, setIsReadOnly] = useState(false);

  const handleLockInputs = () => {
    setIsReadOnly(prev => !prev);
  };

  return <form className={className}>
    <div className='nameBox'>
          <Input
            description={'First Name:'}
            isReadOnly={isReadOnly}
            props={{
              type: 'text',
              placeholder: 'Enter your first name',
            }}
          />
          <Input
            description={'Last Name:'}
            isReadOnly={isReadOnly}
            props={{
              type: 'text',
              placeholder: 'Enter your last name',
            }}
          />
        </div>
        <Input
          description={'Phone number:'}
          isReadOnly={isReadOnly}
          props={{
            type: 'tel',
            placeholder: 'Enter your phone number',
          }}
        />
        <Input
          description={'Email:'}
          isReadOnly={isReadOnly}
          props={{
            type: 'email',
            placeholder: 'Enter your email',
          }}
        />
        <Button description={isReadOnly ? 'Edit' : 'Save'} fun={handleLockInputs} />
  </form>;
};

function EducationInformation({ className }) {
  const [isReadOnly, setIsReadOnly] = useState(false);

  const handleLockInputs = () => {
    setIsReadOnly(prev => !prev);
  };

  return <form className={className}>
    <Input
      description={'The names of the university:'}
      isReadOnly={isReadOnly}
      props={{
        type: 'text',
        placeholder: 'Enter the university you attended',
      }}
    />
    <Input
      description={'Education:'}
      isReadOnly={isReadOnly}
      props={{
        type: 'text',
        placeholder: 'Enter your specialty',
      }}
    />
    <div className='date'>
    <Input
      description={'Beginning of education:'}
      isReadOnly={isReadOnly}
      props={{
        type: 'date',
      }}
    />
    <Input
      description={'End of education:'}
      isReadOnly={isReadOnly}
      props={{
        type: 'date',
      }}
    />
    </div>
    <Button description={isReadOnly ? 'Edit' : 'Save'} fun={handleLockInputs} />
  </form>;
};

function WorkExperienceInformation({ className }) {
 const [workForms, setWorkForms] = useState([
    {
      companyName: '',
      position: '',
      responsibilities: '',
      startDate: '',
      endDate: '',
    },
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...workForms];
    updated[index][field] = value;
    setWorkForms(updated);
  };

  const handleAddForm = () => {
    setWorkForms(prev => [
      ...prev,
      {
        companyName: '',
        position: '',
        responsibilities: '',
        startDate: '',
        endDate: '',
      },
    ]);
  };

  const handleDeleteForm = (indexToDelete) => {
    setWorkForms(prev => prev.filter((_, index) => index !== indexToDelete));
  };

  return <form className={className}>
    { workForms.length > 0 ? (
      workForms.map((form, index) => (
        <WorkForm
          key={index}
          data={form}
          onChange={(field, value) => handleChange(index, field, value)}
          onDelete={() => handleDeleteForm(index)}
        />
    ))) : (
      <p>No work experience yet</p>
      )}
    <Button description={'\u002B'} fun={handleAddForm} />
  </form>;
};

function WorkForm({ data, onChange, onDelete }) {
  const [isReadOnly, setIsReadOnly] = useState(false);

  const handleLockInputs = () => {
    setIsReadOnly(prev => !prev);
  };

  return <div>
    <div>
      <div>
        <WorkInput
          description={'Company Names:'}
          isReadOnly={isReadOnly}
          value={data.companyName}
          onChange={(e) => onChange('companyName', e.target.value)}
          props={{
            type: 'text',
          }}
        />
        <WorkInput
          description={'Position:'}
          isReadOnly={isReadOnly}
          value={data.position}
          onChange={(e) => onChange('position', e.target.value)}
          props={{
            type: 'text',
          }}
        />
      </div>
      <div>
        <TextArea
          description={'Responsibilities:'}
          isReadOnly={isReadOnly}
          value={data.responsibilities}
          onChange={(e) => onChange('responsibilities', e.target.value)}
          props={{placeholder: 'The main responsibilities of your positions are as follows...'}}
        />
        <div className='date'>
          <WorkInput
            description={'Beginning of job:'}
            isReadOnly={isReadOnly}
            value={data.startDate}
            onChange={(e) => onChange('startDate', e.target.value)}
            props={{
              type: 'date',
            }}
          />
          <WorkInput
            description={'End of job:'}
            isReadOnly={isReadOnly}
            value={data.endDate}
            onChange={(e) => onChange('endDate', e.target.value)}
            props={{
              type: 'date',
            }}
          />
          <div className='buttonPanel'>
            <Button description={'Delete'} fun={onDelete} />
            <Button description={isReadOnly ? 'Edit' : 'Save'} fun={handleLockInputs} />
          </div>
        </div>
      </div>
    </div>
  </div>
};






function Input({ description, isReadOnly, props }) {
  const [value, setValue] = useState('');

  return <div>
    {description && <label>{description}</label>}
    <input
      {...props}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      readOnly={isReadOnly}
    />
  </div>
};

function WorkInput({ description, value, onChange, isReadOnly, props }) {
  return (
    <div>
      {description && <label>{description}</label>}
      <input
        {...props}
        value={value}
        onChange={onChange}
        readOnly={isReadOnly}
      />
    </div>
  );
}

function TextArea({ description, value, onChange, isReadOnly, props }) {
  return (
    <div>
      {description && <label>{description}</label>}
      <textarea
        {...props}
        value={value}
        onChange={onChange}
        readOnly={isReadOnly}
      ></textarea>
    </div>
  );
}

function Button({ description, fun  }) {
  return <button
    type="button"
    onClick={fun}
  >{ description }</button>;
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
