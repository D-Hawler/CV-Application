import { useState, useEffect } from 'react';
import { Input } from './InputBoxes';
import { Button } from './Button';

function EducationInformation({ className, locked }) {
  const [isReadOnly, setIsReadOnly] = useState(locked);

  useEffect(() => {
    setIsReadOnly(locked);
  }, [locked]);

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


export default EducationInformation;
