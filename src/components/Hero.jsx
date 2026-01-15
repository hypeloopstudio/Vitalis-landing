import { useState } from 'react';
import { supabase } from '../supabaseClient';

const Hero = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        service: 'Consultas Holísticas'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
                throw new Error('Faltan las credenciales de Supabase. Por favor configura el archivo .env.');
            }

            const { data, error } = await supabase
                .from('leads')
                .insert([
                    {
                        full_name: formData.fullName,
                        email: formData.email,
                        service: formData.service
                    }
                ]);

            if (error) throw error;

            setSubmitStatus('success');
            setFormData({
                fullName: '',
                email: '',
                service: 'Consultas Holísticas'
            });

            // Resetear mensaje de éxito después de 5 segundos
            setTimeout(() => setSubmitStatus(null), 5000);

        } catch (error) {
            console.error('Error enviando formulario:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <header className="relative overflow-hidden py-16 lg:py-24 bg-pattern">
            {/* Background SVG */}
            <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 dark:opacity-5 -z-10 pointer-events-none">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M44.7,-76.4C58.3,-69.2,70,-58.5,78.2,-45.5C86.4,-32.5,91.2,-17.2,90.4,-2.2C89.7,12.8,83.4,27.5,74.5,40.1C65.5,52.6,53.8,63,40.4,70.1C27,77.2,11.9,81,-3.2,85.6C-18.4,90.3,-33.6,95.7,-46.9,90.6C-60.2,85.5,-71.5,70,-79.1,54.1C-86.7,38.2,-90.6,22,-89.4,6.1C-88.3,-9.8,-82,-25.3,-72.6,-38.7C-63.3,-52.1,-50.8,-63.4,-37,-70.5C-23.2,-77.6,-8.1,-80.6,3.4,-86C14.8,-91.3,28.2,-99.1,44.7,-76.4Z" fill="#5a8f8d" transform="translate(100 100)"></path>
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-8">
                        <div>
                            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-primary font-semibold text-sm tracking-wide uppercase mb-4">
                                Rejuvenece tu Vitalidad
                            </span>
                            <h1 className="text-5xl lg:text-7xl font-display font-semibold leading-tight text-slate-900 dark:text-white">
                                Bienestar Personalizado para una <span className="italic text-secondary">Vida Equilibrada</span>
                            </h1>
                            <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                                Vitalis une la atención clínica experta con prácticas holísticas para ayudarte a alcanzar una salud duradera y paz interior. Experimenta la atención médica profesional reinventada.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                <span className="material-symbols-outlined text-accent">check_circle</span>
                                <span>Profesionales Certificados</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                <span className="material-symbols-outlined text-accent">check_circle</span>
                                <span>Atención Basada en Evidencia</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                <span className="material-symbols-outlined text-accent">check_circle</span>
                                <span>Enfoque Holístico</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 relative">
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 backdrop-blur-sm">
                            <h3 className="text-2xl font-display font-semibold mb-6 text-slate-900 dark:text-white">Comienza tu Viaje</h3>

                            {submitStatus === 'success' ? (
                                <div className="text-center py-12 space-y-4">
                                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                                        <span className="material-symbols-outlined text-3xl">check_circle</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">¡Gracias por contactarnos!</h4>
                                    <p className="text-slate-600 dark:text-slate-400">Hemos recibido tus datos correctamente. Un asesor se pondrá en contacto contigo pronto.</p>
                                    <button
                                        onClick={() => setSubmitStatus(null)}
                                        className="text-primary font-medium hover:underline mt-4"
                                    >
                                        Enviar otro formulario
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Nombre Completo</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            required
                                            placeholder="Juan Pérez"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Correo Electrónico</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            placeholder="juan@ejemplo.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Servicio de Interés</label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all cursor-pointer"
                                        >
                                            <option value="Consultas Holísticas">Consultas Holísticas</option>
                                            <option value="Terapia Nutricional">Terapia Nutricional</option>
                                            <option value="Rejuvenecimiento de la Piel">Rejuvenecimiento de la Piel</option>
                                            <option value="Bienestar Mental">Bienestar Mental</option>
                                        </select>
                                    </div>

                                    {submitStatus === 'error' && (
                                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded border border-red-100">
                                            Hubo un error al enviar el formulario. Por favor intenta de nuevo.
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? 'Enviando...' : 'Obtener mi Plan Gratuito'}
                                    </button>
                                    <p className="text-[10px] text-center text-slate-400 mt-4">
                                        Al enviar, aceptas nuestra Política de Privacidad. Sin spam, nunca.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Hero;
