import { useNavigate } from 'react-router-dom';

export const useGoBack = (defaultPath: string = '/') => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return { goBack, fromPath: defaultPath };
};