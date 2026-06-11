// src/hooks/useFetch.js
import { useState, useEffect } from 'react';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Função assíncrona para buscar os dados na API
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        const json = await response.json();
        setData(json); // Salva os dados da API
      } catch (err) {
        setError('Falha ao carregar os dados da API.');
      } finally {
        setLoading(false); // Desliga o carregamento, dando erro ou não
      }
    };

    fetchData();
  }, [url]); // O useEffect roda toda vez que a URL mudar

  return { data, loading, error };
};