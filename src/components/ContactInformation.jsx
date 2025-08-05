import { useState, useEffect } from 'react';
import { Input } from './InputBoxes';
import { Button } from './Button';

function ContactInformation({ className, locked }) {
  const [isReadOnly, setIsReadOnly] = useState(locked);

  useEffect(() => {
    setIsReadOnly(locked);
  }, [locked]);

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
          description={'Phone Number:'}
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


export default ContactInformation;
