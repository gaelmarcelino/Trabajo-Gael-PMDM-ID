import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export function useAuth() {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((event, session) => {
                setUsuario(session?.user ?? null);
                setCargando(false);
            });

        return () => subscription.unsubscribe();
    }, []);

    const cerrarSesion = async () => {
        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error(error.message);
        }
    };

    return { usuario, cargando, cerrarSesion };
}