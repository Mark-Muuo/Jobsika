import React, { useState } from 'react';
import Login from './Login';
import SignUp from './SignUp';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  const handleSwitchToSignUp = () => {
    setIsLogin(false);
  };

  const handleSwitchToLogin = () => {
    setIsLogin(true);
  };

  return (
    <>
      {isLogin ? (
        <Login onSwitchToSignUp={handleSwitchToSignUp} />
      ) : (
        <SignUp onSwitchToLogin={handleSwitchToLogin} />
      )}
    </>
  );
};

export default Auth;
