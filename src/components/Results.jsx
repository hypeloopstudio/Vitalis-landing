const Results = () => {
    return (
        <section className="py-24 overflow-hidden" id="results">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white mb-6">Resultados Reales, Cambios Tangibles</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                            En Vitalis, medimos el progreso a través de algo más que números. Ya sea vitalidad de la piel, salud metabólica o claridad mental, nuestros resultados hablan por sí mismos.
                        </p>

                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-secondary mt-1">done</span>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white">Monitoreo de Precisión</h4>
                                    <p className="text-sm text-slate-500">Biometría avanzada para rastrear la evolución de tu salud interna.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-secondary mt-1">done</span>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white">Rejuvenecimiento Visible</h4>
                                    <p className="text-sm text-slate-500">Diferencias notables en niveles de energía y apariencia física en 12 semanas.</p>
                                </div>
                            </li>
                        </ul>

                        <a href="#" className="inline-flex items-center text-primary font-bold hover:text-opacity-80 transition-colors group">
                            Ver estudios de casos clínicos
                            <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </a>
                    </div>

                    <div className="relative group">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative shadow-lg">
                                    <img
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXpFnojbazKB_9alqFSTRSXGLf34PK3isGmmdNVr-WXmWe-3Zly0lEPrTQOT7aGqiILOXCT418LbsY7EU2zycFOa_D2_xSrSEmIowhCYjPaLTlb6k5ma2NQ2INJPPAtNsfJH-5w08jEOdD-UHEs98CpoTLcu0-0FM17SehpvwKZR-EhI2i5jVnj1Tf8kOTx3p-DBKiRxe7Osc_zPmSgiN9EDJJSg7T2_HhkheWcWJEKjBalio5DR2HquKdzR-ZN8CrJGJTMSKlQ6k"
                                        alt="Antes del tratamiento"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 dark:bg-black/80 text-[10px] font-bold uppercase rounded text-slate-900 dark:text-white">Antes</div>
                                </div>
                            </div>
                            <div className="space-y-4 pt-8">
                                <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative shadow-2xl ring-4 ring-primary/20">
                                    <img
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRTPVmihi7R4SlgKt8VMfGHs7Ny2PJ1TJYBu6oBnS7_OfPslVcuVwLJ2yy5yFIuaHufhzLW4nUJKEn2Hb3hiAuwXt_UKUVGd5r20kToT00IV8OKMj5uPAc9N4HjSY0S5_FFmgDYw2P9BoLotskyMuEqe61TGfhpmjShwY3kaWNu2I_LI0ebPMIeOLMD1gQGTsiRLNMFF9Ae7zTx0Aq1HirrQGhFHrQHmAAlqFe5u5xNxUGUSQmdIAo432zSNPR7e-G8U45u8h-H-g"
                                        alt="Después del tratamiento"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-4 left-4 px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase rounded">Después de 12 Semanas</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Results;
