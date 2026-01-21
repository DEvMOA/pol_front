import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { Loader2 } from 'lucide-react';

import Alert from 'src/components/Alert';

import { signup } from 'redux/slice/auth';
import { getToken } from 'src/utils/auth';

function Signup() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, error, success, errorMessage, isAuthenticated } = useSelector((state) => state.auth);
  const [alert, setAlert] = useState(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const password = watch('password');

  // Redirect if already logged in
  useEffect(() => {
    const token = getToken();
    if (token || isAuthenticated) {
      router.push("/dashboard");
    }
  }, [router, isAuthenticated]);

  // Handle signup success
  useEffect(() => {
    if (success && isAuthenticated) {
      setAlert({ type: 'success', message: 'Inscription réussie! Redirection...' });
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);
    }
  }, [success, isAuthenticated, router]);

  // Handle signup error
  useEffect(() => {
    if (error && errorMessage) {
      let message = errorMessage;
      
      if (errorMessage.includes('email')) {
        message = 'Cet email est déjà utilisé.';
      } else if (errorMessage.includes('network') || errorMessage.includes('Network')) {
        message = 'Impossible de se connecter au serveur. Vérifiez que le backend est démarré.';
      }
      
      setAlert({
        type: 'error',
        message: message || 'Une erreur est survenue lors de l\'inscription',
      });
    }
  }, [error, errorMessage]);

  const onSubmit = async (data) => {
    setAlert(null);
    dispatch(signup({
      name: data.name,
      email: data.email,
      password: data.password,
    }));
  };

  return (
    <div className='grid place-items-center min-h-screen py-12 bg-gray-50'>
      <div className='w-11/12 md:w-1/2 lg:w-1/3 px-8 pt-12 pb-16 bg-white border border-gray-200 rounded-lg shadow-xl'>
        <Link href="/">
          <a className="text-3xl font-bold text-purple-600 hover:text-purple-700 transition-colors block text-center mb-2">
            PowerOnlineLearning
          </a>
        </Link>
        <h2 className='text-2xl font-bold text-center my-4'>Inscription</h2>
        
        {alert && (
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className='flex flex-col gap-4'
        >
          <Controller
            name='name'
            control={control}
            defaultValue=""
            rules={{
              required: 'Name is required.',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters.',
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom complet <span className="text-red-500">*</span>
                </label>
                <input
                  type='text'
                  placeholder='Jean Dupont'
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  {...field}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600">{error.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name='email'
            control={control}
            defaultValue=""
            rules={{
              required: 'Email is required.',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type='email'
                  placeholder='votre.email@exemple.com'
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  {...field}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600">{error.message}</p>
                )}
              </div>
            )}
          />

          <Controller
            name='password'
            control={control}
            defaultValue=""
            rules={{
              required: 'Password is required.',
              minLength: {
                value: 6,
                message: 'Your password must be at least 6 characters.',
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mot de passe <span className="text-red-500">*</span>
                </label>
                <input
                  type='password'
                  placeholder='••••••••'
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  {...field}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600">{error.message}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Minimum 6 caractères
                </p>
              </div>
            )}
          />

          <Controller
            name='confirmPassword'
            control={control}
            defaultValue=""
            rules={{
              required: 'Please confirm your password.',
              validate: (value) =>
                value === password || 'Passwords do not match',
            }}
            render={({ field, fieldState: { error } }) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirmer le mot de passe <span className="text-red-500">*</span>
                </label>
                <input
                  type='password'
                  placeholder='••••••••'
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  {...field}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-600">{error.message}</p>
                )}
              </div>
            )}
          />

          <button
            type='submit'
            className='w-full mt-5 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-4 border-black shadow-lg text-lg'
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="text-white font-bold">Inscription en cours...</span>
              </>
            ) : (
              <span className="text-white font-bold">S'INSCRIRE</span>
            )}
          </button>
        </form>
        
        <div className='text-center mt-6'>
          <p className='text-gray-600'>
            Vous avez déjà un compte?{' '}
            <Link href='/login'>
              <a className='text-purple-600 hover:text-purple-700 font-medium'>
                Se connecter
              </a>
            </Link>
          </p>
        </div>

        <div className='mt-6 text-center text-xs text-gray-500'>
          <p>
            En vous inscrivant, vous devenez automatiquement un{' '}
            <span className='font-medium text-purple-600'>Student</span>.
          </p>
          <p className='mt-2'>
            Vous pourrez demander à devenir instructeur depuis votre dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
