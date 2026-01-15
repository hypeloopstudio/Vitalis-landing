const Consultation = () => {
    return (
        <section className="py-24" id="consultation">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-primary rounded-[2.5rem] p-12 lg:p-24 relative overflow-hidden text-center text-white isolate">
                    {/* Background blurs */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl -z-10 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl -z-10 pointer-events-none"></div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">¿Listo para Experimentar la Verdadera Vitalidad?</h2>
                        <p className="text-lg text-white/80 mb-10 leading-relaxed">
                            Únete a miles que ya han transformado su viaje de salud con Vitalis. Tu primera consulta es el primer paso hacia tu mejor versión.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="#" className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg shadow-black/5">
                                Agendar Mi Consulta
                            </a>
                            <a href="#" className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">
                                Hablar con un Asesor
                            </a>
                        </div>

                        <p className="mt-8 text-sm text-white/60">Cupos limitados disponibles para nuevos pacientes este mes.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Consultation;
