import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const { data, error } = await supabase
                .from('services')
                .select('*')
                .order('created_at', { ascending: true });

            if (error) throw error;
            setServices(data || []);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    };

    // Helper to get styling based on theme
    const getThemeClasses = (theme) => {
        switch (theme) {
            case 'secondary':
                return {
                    colorClass: 'text-secondary',
                    bgClass: 'bg-secondary',
                    borderColor: 'border-secondary/30',
                    tagBg: 'bg-secondary/20'
                };
            case 'accent':
                return {
                    colorClass: 'text-accent',
                    bgClass: 'bg-accent',
                    borderColor: 'border-accent/30',
                    tagBg: 'bg-accent/20'
                };
            case 'primary':
            default:
                return {
                    colorClass: 'text-primary',
                    bgClass: 'bg-primary',
                    borderColor: 'border-primary/30',
                    tagBg: 'bg-primary/20'
                };
        }
    };

    if (loading) {
        return (
            <section className="py-24 bg-background-light dark:bg-slate-900/50" id="services">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-slate-500">Cargando servicios...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="py-24 bg-background-light dark:bg-slate-900/50" id="services">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">Soluciones Integrales de Bienestar</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">Nuestro equipo multidisciplinario aborda tu salud desde todos los ángulos, asegurando una vida equilibrada y vital.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service) => {
                        const style = getThemeClasses(service.theme);
                        return (
                            <div key={service.id} className="group relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 aspect-[3/4] transition-all duration-500 hover:shadow-2xl cursor-pointer">
                                <img
                                    src={service.image_url}
                                    alt={service.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                                <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
                                    <div className={`mb-4 inline-flex items-center justify-center px-3 py-1 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-widest border ${style.tagBg} ${style.colorClass} ${style.borderColor}`}>
                                        {service.category}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                                    <p className="text-white/80 text-sm leading-relaxed max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                                        {service.description}
                                    </p>
                                    <div className={`mt-4 h-0.5 w-12 ${style.bgClass} group-hover:w-full transition-all duration-500`}></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
