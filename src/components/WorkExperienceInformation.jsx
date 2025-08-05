import { useState } from 'react';
import { WorkInput, TextArea } from './InputBoxes';
import { Button } from './Button';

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


export default WorkExperienceInformation;
