import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const values = [
  {
    title: 'Master Perfumers',
    description: 'Every Scentara fragrance is crafted by world-renowned noses, composing olfactory masterpieces that transcend time.',
    num: '01',
  },
  {
    title: 'Glacial Ingredients',
    description: 'We source the most pristine raw materials — from Arctic moss to Alpine wildflowers — ensuring each note speaks with piercing clarity.',
    num: '02',
  },
  {
    title: 'Sustainable Luxury',
    description: 'Our commitment to the planet matches our commitment to beauty. Ethically sourced, cruelty-free, without compromising elegance.',
    num: '03',
  },
  {
    title: 'Timeless Legacy',
    description: 'Founded on the belief that fragrance is the most intimate accessory — unforgettable signatures that endure beyond seasons.',
    num: '04',
  },
];

const milestones = [
  { year: '2018', event: 'Scentara was born with a singular vision: to democratise luxury perfumery.' },
  { year: '2019', event: 'Launched our first curated collection of 12 artisanal fragrances to critical acclaim.' },
  { year: '2021', event: 'Expanded globally with an online atelier, bringing rare scents to every altitude.' },
  { year: '2023', event: 'Introduced our Sustainability Pledge — 100% recyclable packaging and ethically sourced ingredients.' },
  { year: '2025', event: 'Crossed 50+ luxury fragrance partnerships, serving connoisseurs in over 40 countries.' },
  { year: '2026', event: 'Unveiled our ARTIC_01 collection — the experience you see today.' },
];

const About = () => {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 100]);

  return (
    <div className="w-full overflow-hidden bg-darker">

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1600&auto=format&fit=crop"
            alt="Mountains"
            className="w-full h-full object-cover opacity-20 filter grayscale-[60%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-darker via-darker/50 to-transparent" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 px-6 lg:px-12 pb-20 container mx-auto">
          <div className="text-[10px] uppercase tracking-crazy text-glacier mb-6 border-l border-glacier pl-4">
            /// Our Origin.
          </div>
          <h1 className="text-6xl md:text-9xl font-display font-bold text-white leading-[0.9] mb-8 uppercase tracking-tighter">
            Crafting<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-200 to-glacier">Altitude</span>
          </h1>
          <p className="text-gray-400 text-sm tracking-wider leading-relaxed max-w-lg">
            We believe fragrance is the invisible accessory that speaks loudest. Every bottle in our collection is a story forged in the peaks.
          </p>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-darker relative border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-20 brutalist-border-bottom pb-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-5xl md:text-7xl font-display font-medium text-white uppercase tracking-tight"
            >
              What Defines Us
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="p-10 bg-darker group hover:bg-dark/50 transition-all duration-700 relative"
              >
                <span className="text-6xl font-display font-bold text-white/[0.03] absolute top-6 right-8 select-none group-hover:text-glacier/10 transition-colors duration-700">{val.num}</span>
                <h3 className="text-lg font-display text-white mb-4 tracking-widest uppercase group-hover:text-glacier transition-colors duration-500">{val.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed tracking-wider">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-32 bg-darker relative border-t border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-glacier/5 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="mb-20 brutalist-border-bottom pb-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-5xl md:text-7xl font-display font-medium text-white uppercase tracking-tight"
            >
              Milestones
            </motion.h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[1px] bg-white/10" />

            <div className="space-y-0">
              {milestones.map((ms, i) => (
                <motion.div
                  key={ms.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex items-start gap-10 pl-8 md:pl-16 py-8 group hover:bg-dark/20 transition-all duration-500 border-b border-white/5"
                >
                  <div className="absolute left-0 md:left-8 top-1/2 w-2 h-2 bg-glacier -translate-x-[3.5px] -translate-y-1/2 z-10 group-hover:scale-150 transition-transform" />

                  <span className="text-glacier text-2xl font-display shrink-0 tracking-widest">{ms.year}</span>
                  <p className="text-gray-400 text-sm leading-relaxed tracking-wider">{ms.event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-darker border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="text-[20vw] font-display font-bold text-white/[0.02] tracking-tighter">ARTIC</span>
        </div>
        <div className="container mx-auto px-6 max-w-2xl text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-8 uppercase tracking-tight"
          >
            Find Your Signature
          </motion.h2>
          <p className="text-gray-400 mb-12 leading-relaxed tracking-wider text-sm">
            Every altitude begins with a single step. Explore our curated collection and discover the fragrance that tells your story.
          </p>
          <Link to="/shop">
            <Button variant="primary">Explore the Collection <span className="ml-2 font-black">↗</span></Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
