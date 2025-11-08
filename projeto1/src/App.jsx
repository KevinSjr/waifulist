import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchImage = () => {
    setLoading(true);
    setError(null);

    const apiUrl = 'https://api.waifu.im/search';
    const params = {
      height: '>=2000',
    };

    const queryParams = new URLSearchParams();
    for (const key in params) {
      if (Array.isArray(params[key])) {
        params[key].forEach(value => queryParams.append(key, value));
      } else {
        queryParams.set(key, params[key]);
      }
    }

    const requestUrl = `${apiUrl}?${queryParams.toString()}`;

    fetch(requestUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('Request failed with status code: ' + response.status);
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
        if (data.images && data.images.length > 0) {
          setImageUrl(data.images[0].url);
        }
      })
      .catch(error => {
        console.error('An error occurred:', error.message);
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Chama a função automaticamente quando o componente monta
  useEffect(() => {
    fetchImage();
  }, []);

  return (
    <div className="App">
      <h1>Waifu.im Example</h1>

      {error && <p style={{ color: 'red' }}>Erro: {error}</p>}

      {loading ? (
        <p>Carregando imagem...</p>
      ) : imageUrl ? (
        <img
          src={imageUrl}
          alt="Waifu"
          style={{ maxWidth: '80%', borderRadius: '10px', marginBottom: '10px' }}
        />
      ) : (
        <p>Nenhuma imagem carregada.</p>
      )}

      <button onClick={fetchImage} disabled={loading}>
        {loading ? 'Carregando...' : 'Mudar imagem'}
      </button>
    </div>
  );
}
