// src/hooks/useSubmitService.js
import { useState } from 'react';

const useSubmitService = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submit = async (serviceFn) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await serviceFn();
      setSuccess(true);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, success };
};

export default useSubmitService;
