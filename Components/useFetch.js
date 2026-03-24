import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

function useFetch(table, id = null) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCancelled = false;

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            try {
                let query = supabase.from(table).select('*');

                if (id) {
                    query = query.eq('id', id).single();
                }
                const { data: result, error: sbError } = await query;

                if (isCancelled) return;
                if (sbError) {
                    throw new Error(sbError.message);
                }
                setData(result);
                setLoading(false);
            } catch (err) {
                if (isCancelled) return;
                setError(err.message);
                setLoading(false);
            }
        };

        fetchData();

        return () => {
            isCancelled = true;
        };
    }, [table, id]);

    return { data, loading, error };
}