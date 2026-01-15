const Testimonials = () => {
    const testimonials = [
        {
            name: 'Sarah Jenkins',
            title: 'Ejecutiva Corporativa',
            text: '"Vitalis transformó completamente mi enfoque del equilibrio entre el trabajo y la vida personal. Su consulta holística descubrió problemas que mi médico general pasó por alto."',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDajgYhjkF_W2ADFfnVuRVyrEhNbVaX_ot9zN3Su9xO5_uHtqAKUJ5faaihxJ34xHzzDEZ8BJySIt4g-sV59tqY0y_RbqVgYahDcA-nuSNYrbqwTk7i05Ox8iT_uwtADKSGESHEZWKkPPGmj7OFd2iNab_jO5i4GU-dSDoAWZ4ri94wteS32Lp5mjK4B9HsjqAICd2F9gMG9Is9Q-T5U1cE1DT-nvcjuJ6_iTvftjEHM9yACTQ-b_1eFWfaJBa06ixMexrVrZuK7rQ'
        },
        {
            name: 'Marcus Thompson',
            title: 'Atleta Profesional',
            text: '"El plan nutricional fue diseñado específicamente para mi tipo de cuerpo y objetivos. Nunca me he sentido con más energía y concentración."',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqk0CFolboH6feIwXigjKrWA3AsUR0Z89jr-PGO-cuwveOKzABdbhaEHTlmEQ8yYFJPG1vw2lbQwPw3_JTQLS4FGlLOPKrqWT3Zmkbf6qSBT6UglQuPEIY6HlXoYxVVzIKhy-0Qc0VOchDhMgZxWSTouxm0yLr9nD7gfYGW2gBXYiIEnEvw4LcF5m0WqI1nlHR-U_mlw7Q4sLVePHQUvjUU3lk9gR-LfhG6MzDxs4F1oHtHR5L1a9mA4jf35cVbMwvFNJd6le91VU'
        },
        {
            name: 'Elena Rodriguez',
            title: 'Blogger de Bienestar',
            text: '"Un ambiente verdaderamente profesional. El equipo no solo trata los síntomas; trata a la persona. Altamente recomendado."',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrYxUr2JHOl_DIkEaGbsWAiY91GMT3kzpSgxgvDeD5j56Fm9cyyta6hEglmneoRp60_zjgvSAKfbtOtidvsYCzBk_BSZpmNqEW3CxRaIDiCECptFaunP5sgaC3aMOb637YvvqwsjBPpb8-4ULQ-9IzLqGfuAKoj1sdcw2MvGtuDvEhMa8nDBKjBPZdNGPnAWZ2ijaUcty1BW4zDoVluei2UR2vEXAVGQjqTEeVnPJ3qhUUk8DPP0is1iwpjubyo-yMd0Vh71IYUcM'
        }
    ];

    return (
        <section className="py-24 bg-accent/5 dark:bg-slate-900/40" id="testimonials">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">Confiado por Miles</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                            <div className="flex text-secondary mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className="material-symbols-outlined text-[20px]">star</span>
                                ))}
                            </div>
                            <p className="text-slate-600 dark:text-slate-400 italic mb-6 leading-relaxed">{item.text}</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-sm text-slate-900 dark:text-white">{item.name}</h5>
                                    <p className="text-xs text-slate-500">{item.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
