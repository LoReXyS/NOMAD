import { useState } from 'react';
import AuthInput from './AuthInput';
import styles from './PasswordInput.module.css';

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);
  return (
    <AuthInput {...props} type={visible ? 'text' : 'password'}>
      <button
        className={styles.toggle}
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={`${visible ? 'Hide' : 'Show'} ${props.label.toLowerCase()}`}
      >
        {visible ? 'Hide' : 'Show'}
      </button>
    </AuthInput>
  );
}
