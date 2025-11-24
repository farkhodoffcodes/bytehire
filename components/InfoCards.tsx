import React from 'react';

const InfoCards: React.FC = () => {
  return (
    <section className="px-6 pb-20 bg-black">
        <div className="max-w-7xl mx-auto">
            <div className="glass rounded-3xl p-8 md:p-12 overflow-hidden relative flex flex-col md:flex-row justify-between items-end min-h-[320px]">
                {/* Abstract 3D Shape */}
                <div className="absolute right-0 bottom-0 w-full md:w-1/2 h-full pointer-events-none">
                     <div className="absolute bottom-[-50px] right-[10%] w-64 h-64 bg-gradient-to-br from-emerald-600 to-green-900 rounded-full mix-blend-lighten blur-2xl opacity-60"></div>
                     <img 
                        src="https://picsum.photos/id/20/600/400" 
                        alt="Abstract Tech" 
                        className="absolute bottom-0 right-0 w-full h-full object-cover opacity-20 mix-blend-luminosity mask-image-gradient"
                        style={{ maskImage: 'linear-gradient(to left, black, transparent)' }}
                     />
                </div>

                <div className="relative z-10 max-w-lg">
                    <h3 className="text-3xl md:text-5xl text-white font-light leading-tight mb-4">
                        Smart strategies <br/> for the <span className="text-emerald-500 font-normal">future</span>
                    </h3>
                    <p className="text-gray-400 mb-8">Tech Innovators Summit 2024</p>
                    
                    <div className="flex items-center gap-2 text-emerald-500 font-bold">
                        <span>::: ByteHire</span>
                    </div>
                </div>

                <div className="relative z-10 flex flex-col items-end mt-8 md:mt-0">
                    <p className="text-[10px] text-gray-500 mb-2 font-mono">July 24 / 20:00</p>
                    {/* Barcode Graphic */}
                    <div className="flex gap-1 h-16 opacity-70">
                        {[...Array(20)].map((_, i) => (
                            <div 
                                key={i} 
                                className="bg-white" 
                                style={{ 
                                    width: Math.random() > 0.5 ? '2px' : '4px', 
                                    opacity: Math.random() > 0.3 ? 1 : 0.5 
                                }}
                            ></div>
                        ))}
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1 font-mono rotate-90 origin-right translate-x-4 -translate-y-10">CC License 4.00</p>
                </div>
            </div>
        </div>
    </section>
  );
};

export default InfoCards;