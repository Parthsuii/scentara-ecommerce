import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

const values = [
  {
    title: 'Master Perfumers',
    description: 'Every Scentara fragrance is crafted by world-renowned noses, selected for their extraordinary ability to compose olfactory masterpieces that transcend time.',
    icon: '✦',
  },
  {
    title: 'Rare Ingredients',
    description: 'We source the finest raw materials from across the globe — from Bulgarian rose fields to Indian sandalwood forests — ensuring each note speaks with authentic clarity.',
    icon: '❖',
  },
  {
    title: 'Sustainable Luxury',
    description: 'Our commitment to the planet matches our commitment to beauty. Ethically sourced, cruelty-free, and packaged in recyclable materials without compromising elegance.',
    icon: '◆',
  },
  {
    title: 'Timeless Legacy',
    description: 'Founded on the belief that fragrance is the most intimate accessory, we curate scents that become part of your identity — unforgettable signatures that endure.',
    icon: '♦',
  },
];

const milestones = [
  { year: '2018', event: 'Scentara was born in Paris with a singular vision: to democratise luxury perfumery.' },
  { year: '2019', event: 'Launched our first curated collection of 12 artisanal fragrances to critical acclaim.' },
  { year: '2020', event: 'Expanded globally with an online atelier, bringing rare scents to every doorstep.' },
  { year: '2022', event: 'Introduced our Sustainability Pledge — 100% recyclable packaging and ethically sourced ingredients.' },
  { year: '2024', event: 'Crossed 50+ luxury fragrance partnerships, serving connoisseurs in over 40 countries.' },
  { year: '2026', event: 'Unveiled our immersive digital boutique — the experience you see today.' },
];

const About = () => {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, 100]);

  return (
    <div className="w-full overflow-hidden bg-darker">

      {/* ── Hero Section ──────────────────────────────────────────────── */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1600&auto=format&fit=crop"
            alt="Luxury perfumery"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-darker/30 via-darker/60 to-darker" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <h4 className="text-gold tracking-widest text-sm uppercase mb-6">The Scentara Story</h4>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
            Crafting <span className="shimmer-text">Aura</span>,<br /> Since 2018.
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mx-auto">
            We believe fragrance is the invisible accessory that speaks loudest. Every bottle in our collection is a story waiting to be worn.
          </p>
        </motion.div>
      </section>

      {/* ── Our Philosophy ─────────────────────────────────────────────── */}
      <section className="py-28 bg-dark relative border-t border-border-glass">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-20">
            <motion.h4
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-gold tracking-widest text-sm uppercase mb-4"
            >
              Our Philosophy
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-white"
            >
              What Defines Us
            </motion.h2>
            <div className="w-16 h-[1px] bg-gold mx-auto mt-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="glass-card p-8 border border-border-glass hover:border-gold/40 transition-colors group"
              >
                <span className="text-3xl text-gold mb-4 block group-hover:scale-110 transition-transform origin-left">{val.icon}</span>
                <h3 className="text-xl font-serif text-white mb-3 tracking-wide">{val.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey Timeline ───────────────────────────────────────────── */}
      <section className="py-28 bg-darker relative border-t border-border-glass overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />

        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <div className="text-center mb-20">
            <motion.h4
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-gold tracking-widest text-sm uppercase mb-4"
            >
              Our Journey
            </motion.h4>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-white"
            >
              Milestones
            </motion.h2>
            <div className="w-16 h-[1px] bg-gold mx-auto mt-8" />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-border-glass md:-translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((ms, i) => (
                <motion.div
                  key={ms.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gold border-4 border-darker -translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <span className="text-gold text-2xl font-serif block mb-2">{ms.year}</span>
                    <p className="text-gray-400 text-sm leading-relaxed">{ms.event}</p>
                  </div>

                  {/* Spacer for other side */}
                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Call to Action ─────────────────────────────────────────────── */}
      <section className="py-24 bg-dark border-t border-border-glass text-center">
        <div className="container mx-auto px-6 max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-4xl font-serif text-white mb-6"
          >
            Find Your Signature
          </motion.h2>
          <p className="text-gray-400 mb-10 leading-relaxed">
            Every journey begins with a single note. Explore our curated collection and discover the fragrance that tells your story.
          </p>
          <Link to="/shop">
            <Button variant="primary">Explore the Collection</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
